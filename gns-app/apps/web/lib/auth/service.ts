import type {
  CreateDemoSessionInput,
  ProviderExchangeInput,
  ProviderExchangeResponse,
  SessionResponse,
  SessionUser,
} from '@gns/types';
import { DEMO_AUTH_OUTCOMES } from '@gns/types';
import {
  buildDemoSessionUser,
  buildExperienceFromSession,
  buildSessionFromUser,
} from '@gns/msw/mock-auth';

import { getSessionFromCookieStore, normalizeRedirectTarget } from './session';
import type { CookieReader } from './session';

export type DemoAuthSessionResult = {
  payload: SessionResponse;
  sessionUser: SessionUser;
};

export type ProviderExchangeResult = {
  response: ProviderExchangeResponse;
  sessionUser?: SessionUser;
};

const EMPTY_SESSION_RESPONSE: SessionResponse = {
  experience: null,
  session: null,
};

function getProviderExchangeNextHref(input: ProviderExchangeInput): string {
  const safeRedirectTarget = normalizeRedirectTarget(input.redirectTo);
  const outcome = DEMO_AUTH_OUTCOMES[input.scenario];

  switch (outcome.nextStep) {
    case 'session':
      return safeRedirectTarget ?? '/lobby';
    case 'suspended':
      return '/account/suspended';
    case 'failed':
      return '/auth/signin-failed';
    case 'consent':
    default:
      return safeRedirectTarget
        ? `/auth/consent?provider=${input.provider}&redirectTo=${encodeURIComponent(safeRedirectTarget)}`
        : `/auth/consent?provider=${input.provider}`;
  }
}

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

export function exchangeDemoAuthProvider(
  input: ProviderExchangeInput,
): ProviderExchangeResult {
  const outcome = DEMO_AUTH_OUTCOMES[input.scenario];
  const sessionResult = outcome.createsSession
    ? createDemoAuthSession({
        provider: input.provider,
        scenario: 'existing',
      })
    : null;
  const sessionResponse = sessionResult?.payload ?? EMPTY_SESSION_RESPONSE;

  return {
    response: {
      nextHref: getProviderExchangeNextHref(input),
      outcome,
      sessionResponse,
    },
    sessionUser: sessionResult?.sessionUser,
  };
}
