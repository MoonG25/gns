import { NextResponse } from 'next/server';

import { buildDemoSessionUser, buildSessionFromUser } from '@gns/msw/mock-auth';
import type { CreateDemoSessionInput } from '@gns/types';

import { writeSessionCookies } from '../../../../lib/auth/session';

export async function POST(request: Request) {
  const input = (await request.json()) as CreateDemoSessionInput;

  if (!input?.provider) {
    return NextResponse.json(
      { message: 'provider is required' },
      { status: 400 },
    );
  }

  const sessionUser = buildDemoSessionUser(input);
  const response = NextResponse.json({
    session: buildSessionFromUser(sessionUser),
  });

  writeSessionCookies(response, sessionUser);

  return response;
}
