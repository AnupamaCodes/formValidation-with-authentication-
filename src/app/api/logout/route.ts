import { NextResponse } from 'next/server';

export async function POST() {
  try {
    const response = NextResponse.json({ message: 'Logout successful' }, { status: 200 });

    response.cookies.set('token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      expires: new Date(0),
      path: '/',
    });

    return response;
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error('Logout route error:', err.message);
    } else {
      console.error('Logout route unknown error:', err);
    }

    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
