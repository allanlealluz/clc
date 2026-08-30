import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

export default auth((req) => {
  if (!req.nextUrl.pathname.startsWith('/admin')) return;

  if (!req.auth) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('callbackUrl', req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!req.auth.user?.isAdmin) {
    return NextResponse.redirect(new URL('/', req.url));
  }
});

export const config = {
  matcher: ['/admin/:path*'],
};