import { NextResponse } from 'next/server';

import type { CreateDemoSessionInput } from '@gns/types';

import { createDemoAuthSession } from '../../../../lib/auth/service';
import { writeSessionCookies } from '../../../../lib/auth/session';

export async function POST(request: Request) {
  const input = (await request.json()) as CreateDemoSessionInput;

  if (!input?.provider) {
    return NextResponse.json(
      { message: 'provider is required' },
      { status: 400 },
    );
  }

  const { payload, sessionUser } = createDemoAuthSession(input);
  const response = NextResponse.json(payload);

  writeSessionCookies(response, sessionUser);

  return response;
}
