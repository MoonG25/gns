import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import {
  clearSessionCookies,
  getSessionFromCookieStore,
} from '../../../../lib/auth/session';

export async function GET() {
  const cookieStore = await cookies();

  return NextResponse.json({
    session: getSessionFromCookieStore(cookieStore),
  });
}

export async function DELETE() {
  const response = new NextResponse(null, { status: 204 });

  clearSessionCookies(response);

  return response;
}
