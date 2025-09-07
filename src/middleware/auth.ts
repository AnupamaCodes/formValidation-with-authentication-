import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';

export function middleware(req: NextRequest) {
  const token = req.cookies.get('token')?.value;

  // Agar token nahi hai toh redirect to login
  if (!token) {
    return NextResponse.redirect(new URL('/login', req.url));
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    return NextResponse.next(); // token valid → allow
  } catch (error: unknown) {
    // agar tumhe error ka message chahiye toh instanceof check karna padega
    if (error instanceof Error) {
      console.error('JWT Error:', error.message);
    }
    return NextResponse.redirect(new URL('/login', req.url));
  }
}

// 👇 middleware kin routes pe chalega
export const config = {
  matcher: ['/dashboard/:path*'],
};
