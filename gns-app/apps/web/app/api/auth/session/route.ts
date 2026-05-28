import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { buildExperienceFromSession } from '@gns/msw/mock-auth';

import {
  clearSessionCookies,
  getSessionFromCookieStore,
} from '../../../../lib/auth/session';

export async function GET() {
  const cookieStore = await cookies();
  const session = getSessionFromCookieStore(cookieStore);

  return NextResponse.json({
    experience: session ? buildExperienceFromSession(session) : null,
    session,
  });
}

export async function DELETE() {
  const response = new NextResponse(null, { status: 204 });

  clearSessionCookies(response);

  return response;
}
