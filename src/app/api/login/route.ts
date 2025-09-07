import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/mongodb';
import User from '../../models/user';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(req: Request) {
  try {
    console.log('Login API called');
    await connectDB();
    console.log('MongoDB connected');

    const body = await req.json();
    console.log('Received body:', body);

    const { email, password } = body;

    const user = await User.findOne({ email });
    if (!user) {
      console.log('User not found:', email);
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 400 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password mismatch for user:', email);
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 400 });
    }

    // Generate JWT token
    const token = jwt.sign({ email: user.email, name: user.name }, process.env.JWT_SECRET!, {
      expiresIn: '7d',
    });

    const response = NextResponse.json(
      {
        message: 'Login successful',
        user: { email: user.email, name: user.name },
      },
      { status: 200 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    console.log('Login successful for user:', email);
    return response;
  } catch (err) {
    console.error('Login route error:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
