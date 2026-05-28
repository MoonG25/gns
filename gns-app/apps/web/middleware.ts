import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import {
  hasActiveSession,
  isAuthFlowRoute,
  isProtectedRoute,
  normalizeRedirectTarget,
} from './lib/auth/session';

export function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const hasSession = hasActiveSession(request.cookies);

  if (!hasSession && isProtectedRoute(nextUrl.pathname)) {
    const redirectUrl = new URL('/', request.url);
    const targetPath = `${nextUrl.pathname}${nextUrl.search}`;

    redirectUrl.searchParams.set('redirectTo', targetPath);

    return NextResponse.redirect(redirectUrl);
  }

  if (hasSession && isAuthFlowRoute(nextUrl.pathname)) {
    const redirectTarget =
      normalizeRedirectTarget(nextUrl.searchParams.get('redirectTo')) ??
      '/lobby';

    return NextResponse.redirect(new URL(redirectTarget, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/friends/:path*',
    '/lobby/:path*',
    '/profile/:path*',
    '/room/:path*',
    '/auth/consent/:path*',
    '/onboarding/:path*',
  ],
};
