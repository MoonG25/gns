import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

import { readAuthSession } from '../../../../lib/auth/service';
import { clearSessionCookies } from '../../../../lib/auth/session';

export async function GET() {
  return NextResponse.json(readAuthSession(await cookies()));
}

export async function DELETE() {
  const response = new NextResponse(null, { status: 204 });

  clearSessionCookies(response);

  return response;
}
