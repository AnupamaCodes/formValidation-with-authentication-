// app/api/dashboard/route.ts
import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
// import { connectDB } from '@/app/lib/mongodb';
import User from '@/app/models/user';

// Lean type for users fetched from MongoDB
interface UserLean {
  _id: string;   // lean() converts ObjectId to string automatically
  name: string;
  email: string;
  jobRole?: string;
  location?: string;
  department?: string;
  experience?: string;
  phone?: string;
}

// GET all users
export async function GET(req: Request) {
  try {
    const token = req.headers.get('cookie')?.split('token=')[1]?.split(';')[0];
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { email: string };

    // await connectDB();

    const users = await User.find({}).lean(); // TypeScript will infer type

    const tableData = users.map((user: any) => ({
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      jobRole: user.jobRole || 'N/A',
      location: user.location || 'N/A',
      department: user.department || 'N/A',
      experience: user.experience || 'N/A',
      phone: user.phone || 'N/A',
    }));

    const chartMap: Record<string, number> = {};
    users.forEach((user: any) => {
      const role = user.jobRole || 'Other';
      chartMap[role] = (chartMap[role] || 0) + 1;
    });

    const chartData = Object.keys(chartMap).map(role => ({
      role,
      count: chartMap[role],
    }));

    return NextResponse.json({ tableData, chartData, user: decoded });
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
}

// DELETE user by ID (query parameter)
export async function DELETE(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id'); // ✅ get from query
    if (!id) return NextResponse.json({ error: 'User ID required' }, { status: 400 });

    // await connectDB();
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser)
      return NextResponse.json({ error: 'User not found' }, { status: 404 });

    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}

// PUT (edit user) by ID (query parameter)
export async function PUT(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id'); // ✅ get from query
    if (!id) return NextResponse.json({ error: 'User ID required' }, { status: 400 });

    const updates = await req.json();

    // await connectDB();
    const updatedUser = await User.findByIdAndUpdate(id, updates, { new: true }).lean();

    if (!updatedUser)
      return NextResponse.json({ error: 'User not found' }, { status: 404 });

    return NextResponse.json({ message: 'User updated successfully', user: updatedUser });
  } catch (error) {
    console.error('PUT error:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}
