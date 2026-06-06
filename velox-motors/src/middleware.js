import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Admin routes — require ADMIN role
    if (pathname.startsWith('/admin')) {
      if (token?.role !== 'ADMIN') {
        return NextResponse.rewrite(new URL('/unauthorized', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl;

        // Public routes — always accessible
        if (
          pathname === '/' ||
          pathname.startsWith('/catalog') ||
          pathname.startsWith('/vehicle') ||
          pathname.startsWith('/contact') ||
          pathname.startsWith('/api') ||
          pathname.startsWith('/_next') ||
          pathname.startsWith('/images') ||
          pathname === '/unauthorized'
        ) {
          return true;
        }

        // Auth routes — only for guests
        if (pathname.startsWith('/login') || pathname.startsWith('/register')) {
          return true;
        }

        // Everything else requires authentication
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
