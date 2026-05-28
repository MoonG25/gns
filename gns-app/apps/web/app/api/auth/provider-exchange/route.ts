import { NextResponse } from 'next/server';

import type { AuthProvider, ProviderExchangeInput } from '@gns/types';
import { resolveDemoAuthScenario } from '@gns/types';

import { exchangeDemoAuthProvider } from '../../../../lib/auth/service';
import { writeSessionCookies } from '../../../../lib/auth/session';

function resolveAuthProvider(provider: unknown): AuthProvider | null {
  return provider === 'discord' || provider === 'google' || provider === 'steam'
    ? provider
    : null;
}

export async function POST(request: Request) {
  const input = (await request.json()) as Partial<ProviderExchangeInput>;
  const provider = resolveAuthProvider(input.provider);

  if (!provider) {
    return NextResponse.json(
      { message: 'provider is required' },
      { status: 400 },
    );
  }

  const exchange = exchangeDemoAuthProvider({
    provider,
    redirectTo: input.redirectTo,
    scenario: resolveDemoAuthScenario(input.scenario),
  });
  const response = NextResponse.json(exchange.response);

  if (exchange.sessionUser) {
    writeSessionCookies(response, exchange.sessionUser);
  }

  return response;
}
