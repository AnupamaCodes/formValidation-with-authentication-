import { NextResponse } from 'next/server';
import User from '@/app/models/user';
// import { connectDB } from '@/app/lib/mongodb';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('Form body:', body); 
    // await connectDB();

    //email
    const existingUser = await User.findOne({ email: body.email });
    if (existingUser) return NextResponse.json({ error: 'User already exists' }, { status: 400 });
   
    //ph
    const existingPhone = await User.findOne({ phone: body.phone });
    if (existingPhone) {
      return NextResponse.json({ error: 'Phone number already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    const user = new User({
      ...body, // ✅ save all fields from formData
      password: hashedPassword,
    });

    await user.save();

    return NextResponse.json({ message: 'User registered successfully' });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
