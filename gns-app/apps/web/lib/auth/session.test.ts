import { buildDemoSessionUser } from '@gns/msw/mock-auth';

import {
  getSessionFromCookieStore,
  hasActiveSession,
  isAuthFlowRoute,
  isProtectedRoute,
  writeSessionCookies,
} from './session';

function createCookieStore(cookieValues: Record<string, string>) {
  return {
    get(name: string) {
      const value = cookieValues[name];

      return value ? { value } : undefined;
    },
  };
}

test('active session cookies resolve into an app session', () => {
  const sessionUser = buildDemoSessionUser({
    nickname: 'FreshHost',
    provider: 'discord',
  });
  const cookiesWritten = new Map<string, string>();
  const response = {
    cookies: {
      set(name: string, value: string) {
        cookiesWritten.set(name, value);
      },
    },
  };

  writeSessionCookies(response, sessionUser);

  const session = getSessionFromCookieStore(
    createCookieStore(Object.fromEntries(cookiesWritten.entries())),
  );

  expect(session?.user.nickname).toBe('FreshHost');
  expect(session?.notificationCount).toBe(3);
});

test('guard helpers classify protected and auth routes', () => {
  expect(isProtectedRoute('/lobby')).toBe(true);
  expect(isProtectedRoute('/room')).toBe(true);
  expect(isProtectedRoute('/ui')).toBe(false);
  expect(isAuthFlowRoute('/auth/consent?provider=discord')).toBe(true);
  expect(isAuthFlowRoute('/auth/signin-failed')).toBe(false);
});

test('active cookie detection only passes for active sessions', () => {
  expect(hasActiveSession(createCookieStore({ gns_session: 'active' }))).toBe(
    true,
  );
  expect(hasActiveSession(createCookieStore({ gns_session: 'guest' }))).toBe(
    false,
  );
});
