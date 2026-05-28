import type {
  CreateDemoSessionInput,
  SessionResponse,
  SessionUser,
} from '@gns/types';
import {
  buildDemoSessionUser,
  buildExperienceFromSession,
  buildSessionFromUser,
} from '@gns/msw/mock-auth';

import { getSessionFromCookieStore } from './session';
import type { CookieReader } from './session';

export type DemoAuthSessionResult = {
  payload: SessionResponse;
  sessionUser: SessionUser;
};

export function readAuthSession(cookieStore: CookieReader): SessionResponse {
  const session = getSessionFromCookieStore(cookieStore);

  return {
    experience: session ? buildExperienceFromSession(session) : null,
    session,
  };
}

export function createDemoAuthSession(
  input: CreateDemoSessionInput,
): DemoAuthSessionResult {
  const sessionUser = buildDemoSessionUser(input);
  const session = buildSessionFromUser(sessionUser);

  return {
    payload: {
      experience: buildExperienceFromSession(session),
      session,
    },
    sessionUser,
  };
}
