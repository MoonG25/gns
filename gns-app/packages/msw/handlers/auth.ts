import { http, HttpResponse } from 'msw';

import type { CreateDemoSessionInput, SessionResponse } from '@gns/types';

import {
  buildDemoSessionUser,
  buildExperienceFromSession,
  buildSessionFromUser,
  parseSessionUser,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_VALUE,
  SESSION_MAX_AGE_SECONDS,
  SESSION_PROFILE_COOKIE_NAME,
  serializeSessionUser,
} from '../mock-auth';

function getSessionResponse(request: Request): SessionResponse {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const serializedUser = cookieHeader
    .split(';')
    .map((cookiePart) => cookiePart.trim())
    .find((cookiePart) =>
      cookiePart.startsWith(`${SESSION_PROFILE_COOKIE_NAME}=`),
    )
    ?.slice(`${SESSION_PROFILE_COOKIE_NAME}=`.length);
  const hasActiveSession = cookieHeader.includes(
    `${SESSION_COOKIE_NAME}=${SESSION_COOKIE_VALUE}`,
  );

  if (!hasActiveSession) {
    return { experience: null, session: null };
  }

  const sessionUser = parseSessionUser(serializedUser);
  const session = sessionUser ? buildSessionFromUser(sessionUser) : null;

  return {
    experience: session ? buildExperienceFromSession(session) : null,
    session,
  };
}

export const authHandlers = [
  http.get('/api/auth/session', ({ request }) => {
    return HttpResponse.json(getSessionResponse(request));
  }),
  http.post('/api/auth/demo-login', async ({ request }) => {
    const input = (await request.json()) as CreateDemoSessionInput;
    const sessionUser = buildDemoSessionUser(input);
    const session = buildSessionFromUser(sessionUser);

    return HttpResponse.json(
      {
        experience: buildExperienceFromSession(session),
        session,
      },
      {
        headers: {
          'Set-Cookie': [
            `${SESSION_COOKIE_NAME}=${SESSION_COOKIE_VALUE}; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}; SameSite=Lax`,
            `${SESSION_PROFILE_COOKIE_NAME}=${serializeSessionUser(sessionUser)}; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}; SameSite=Lax`,
          ].join(', '),
        },
      },
    );
  }),
  http.delete('/api/auth/session', () => {
    return new HttpResponse(null, {
      headers: {
        'Set-Cookie': [
          `${SESSION_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`,
          `${SESSION_PROFILE_COOKIE_NAME}=; Path=/; Max-Age=0; SameSite=Lax`,
        ].join(', '),
      },
      status: 204,
    });
  }),
];
