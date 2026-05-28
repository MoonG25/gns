import type { AppSession, SessionUser } from '@gns/types';
import {
  buildDemoSessionUser,
  buildSessionFromUser,
  parseSessionUser,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_VALUE,
  SESSION_MAX_AGE_SECONDS,
  SESSION_PROFILE_COOKIE_NAME,
  serializeSessionUser,
} from '@gns/msw/mock-auth';

export type CookieReader = {
  get(name: string): { value: string } | undefined;
};

export const PROTECTED_ROUTE_PREFIXES = [
  '/friends',
  '/lobby',
  '/profile',
  '/room',
];
export const AUTH_FLOW_ROUTE_PREFIXES = ['/auth/consent', '/onboarding'];

function getFallbackSessionUser(): SessionUser {
  return buildDemoSessionUser({
    provider: 'discord',
    scenario: 'existing',
  });
}

export function hasActiveSession(cookieStore: CookieReader): boolean {
  return cookieStore.get(SESSION_COOKIE_NAME)?.value === SESSION_COOKIE_VALUE;
}

export function getSessionFromCookieStore(
  cookieStore: CookieReader,
): AppSession | null {
  if (!hasActiveSession(cookieStore)) {
    return null;
  }

  const sessionUser =
    parseSessionUser(cookieStore.get(SESSION_PROFILE_COOKIE_NAME)?.value) ??
    getFallbackSessionUser();

  return buildSessionFromUser(sessionUser);
}

export function writeSessionCookies(
  response: {
    cookies: {
      set(
        name: string,
        value: string,
        options: {
          httpOnly: boolean;
          maxAge: number;
          path: string;
          sameSite: 'lax';
        },
      ): void;
    };
  },
  sessionUser: SessionUser,
): void {
  response.cookies.set(SESSION_COOKIE_NAME, SESSION_COOKIE_VALUE, {
    httpOnly: true,
    maxAge: SESSION_MAX_AGE_SECONDS,
    path: '/',
    sameSite: 'lax',
  });
  response.cookies.set(
    SESSION_PROFILE_COOKIE_NAME,
    serializeSessionUser(sessionUser),
    {
      httpOnly: true,
      maxAge: SESSION_MAX_AGE_SECONDS,
      path: '/',
      sameSite: 'lax',
    },
  );
}

export function clearSessionCookies(response: {
  cookies: {
    set(
      name: string,
      value: string,
      options: {
        httpOnly: boolean;
        maxAge: number;
        path: string;
        sameSite: 'lax';
      },
    ): void;
  };
}): void {
  response.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    maxAge: 0,
    path: '/',
    sameSite: 'lax',
  });
  response.cookies.set(SESSION_PROFILE_COOKIE_NAME, '', {
    httpOnly: true,
    maxAge: 0,
    path: '/',
    sameSite: 'lax',
  });
}

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export function isAuthFlowRoute(pathname: string): boolean {
  return AUTH_FLOW_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export function normalizeRedirectTarget(
  redirectTo: string | null | undefined,
): string | null {
  if (!redirectTo || !redirectTo.startsWith('/')) {
    return null;
  }

  try {
    const redirectUrl = new URL(redirectTo, 'http://gns.local');
    const targetPath = `${redirectUrl.pathname}${redirectUrl.search}`;

    return isProtectedRoute(redirectUrl.pathname) ? targetPath : null;
  } catch {
    return null;
  }
}
