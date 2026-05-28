import type { CreateDemoSessionInput, SessionResponse } from '@gns/types';

async function parseSessionResponse(
  response: Response,
): Promise<SessionResponse> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  if (response.status === 204) {
    return { experience: null, session: null };
  }

  return (await response.json()) as SessionResponse;
}

export async function getSession(): Promise<SessionResponse['session']> {
  const response = await fetch('/api/auth/session', {
    cache: 'no-store',
    credentials: 'same-origin',
  });

  return (await parseSessionResponse(response)).session;
}

export async function createDemoSession(
  input: CreateDemoSessionInput,
): Promise<SessionResponse['session']> {
  const response = await fetch('/api/auth/demo-login', {
    body: JSON.stringify(input),
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });

  return (await parseSessionResponse(response)).session;
}

export async function deleteSession(): Promise<void> {
  const response = await fetch('/api/auth/session', {
    credentials: 'same-origin',
    method: 'DELETE',
  });

  await parseSessionResponse(response);
}
