import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  createDemoSessionResponse,
  deleteSession,
  exchangeDemoProvider,
  getSession,
  getSessionResponse,
} from './index';

const sessionResponse = {
  experience: {
    friends: {
      groups: [],
      heading: "NovaHost's squad radar",
      intro: 'Friends intro',
    },
    lobby: {
      bannerDescription: 'Banner body',
      bannerTitle: '3 session updates are waiting',
      ctaLabel: 'Host room',
      filters: [],
      heading: 'Welcome back, NovaHost',
      intro: 'Lobby intro',
      rooms: [],
      tabs: [],
    },
    profile: {
      favoriteGamesHeading: 'Favorite games',
      heading: 'NovaHost',
      notificationDescription: 'Session-backed preference preview',
      notificationHeading: 'Room invites and reminder notifications',
    },
  },
  session: {
    notificationCount: 3,
    status: 'authenticated',
    user: {
      favoriteGames: ['Valorant'],
      id: 'user-discord-novahost',
      nickname: 'NovaHost',
      notificationsEnabled: true,
      presence: 'on',
      provider: 'discord',
      role: 'host',
    },
  },
} as const;

afterEach(() => {
  vi.restoreAllMocks();
});

describe('@gns/api-client auth helpers', () => {
  it('returns the full session response when fetching the active session', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(JSON.stringify(sessionResponse)))
      .mockResolvedValueOnce(new Response(JSON.stringify(sessionResponse)));

    await expect(getSessionResponse()).resolves.toEqual(sessionResponse);
    await expect(getSession()).resolves.toEqual(sessionResponse.session);

    expect(fetchMock).toHaveBeenNthCalledWith(1, '/api/auth/session', {
      cache: 'no-store',
      credentials: 'same-origin',
    });
  });

  it('posts demo auth input and returns the full response payload', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(sessionResponse)));

    await expect(
      createDemoSessionResponse({
        provider: 'discord',
        scenario: 'existing',
      }),
    ).resolves.toEqual(sessionResponse);

    expect(fetchMock).toHaveBeenCalledWith('/api/auth/demo-login', {
      body: JSON.stringify({
        provider: 'discord',
        scenario: 'existing',
      }),
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
    });
  });

  it('exchanges provider callback input and returns the next href', async () => {
    const exchangeResponse = {
      nextHref: '/lobby',
      outcome: {
        callbackDescription: 'Returning user',
        callbackLabel: 'Returning user',
        createsSession: true,
        defaultProvider: 'google',
        landingDescription: 'Returning user',
        landingLabel: 'Google returning demo',
        nextStep: 'session',
        scenario: 'existing',
        statusLabel: 'Session ready',
      },
      sessionResponse,
    };
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(JSON.stringify(exchangeResponse)));

    await expect(
      exchangeDemoProvider({
        provider: 'google',
        scenario: 'existing',
      }),
    ).resolves.toEqual(exchangeResponse);

    expect(fetchMock).toHaveBeenCalledWith('/api/auth/provider-exchange', {
      body: JSON.stringify({
        provider: 'google',
        scenario: 'existing',
      }),
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
      },
      method: 'POST',
    });
  });

  it('treats empty session deletes as a cleared response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(null, { status: 204 }),
    );

    await expect(deleteSession()).resolves.toBeUndefined();
  });
});
