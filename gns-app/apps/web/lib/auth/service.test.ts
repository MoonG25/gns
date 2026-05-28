import { buildDemoSessionUser } from '@gns/msw/mock-auth';

import { writeSessionCookies } from './session';
import {
  createDemoAuthSession,
  exchangeDemoAuthProvider,
  readAuthSession,
} from './service';

function createCookieStore(cookieValues: Record<string, string>) {
  return {
    get(name: string) {
      const value = cookieValues[name];

      return value ? { value } : undefined;
    },
  };
}

test('readAuthSession returns null payload pieces for guests', () => {
  expect(readAuthSession(createCookieStore({}))).toEqual({
    experience: null,
    session: null,
  });
});

test('readAuthSession hydrates experience from active session cookies', () => {
  const sessionUser = buildDemoSessionUser({
    nickname: 'AdapterHost',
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

  const payload = readAuthSession(
    createCookieStore(Object.fromEntries(cookiesWritten.entries())),
  );

  expect(payload.session?.user.nickname).toBe('AdapterHost');
  expect(payload.experience?.lobby.heading).toBe('Welcome back, AdapterHost');
});

test('createDemoAuthSession returns the cookie profile and public payload', () => {
  const result = createDemoAuthSession({
    provider: 'google',
    scenario: 'existing',
  });

  expect(result.sessionUser.nickname).toBe('QueueKeeper');
  expect(result.payload.session?.user.provider).toBe('google');
  expect(result.payload.experience?.profile.heading).toBe('QueueKeeper');
});

test('exchangeDemoAuthProvider creates a session for returning users', () => {
  const result = exchangeDemoAuthProvider({
    provider: 'google',
    redirectTo: '/profile',
    scenario: 'existing',
  });

  expect(result.sessionUser?.nickname).toBe('QueueKeeper');
  expect(result.response.nextHref).toBe('/profile');
  expect(result.response.sessionResponse.session?.user.provider).toBe('google');
});

test('exchangeDemoAuthProvider keeps non-session outcomes side effect free', () => {
  const failed = exchangeDemoAuthProvider({
    provider: 'discord',
    scenario: 'failed',
  });
  const onboarding = exchangeDemoAuthProvider({
    provider: 'discord',
    redirectTo: '/friends',
    scenario: 'new',
  });

  expect(failed.sessionUser).toBeUndefined();
  expect(failed.response.nextHref).toBe('/auth/signin-failed');
  expect(failed.response.sessionResponse.session).toBeNull();
  expect(onboarding.response.nextHref).toBe(
    '/auth/consent?provider=discord&redirectTo=%2Ffriends',
  );
});
