import type {
  CreateDemoSessionInput,
  ProviderExchangeInput,
  ProviderExchangeResponse,
  SessionResponse,
} from '@gns/types';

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

async function parseProviderExchangeResponse(
  response: Response,
): Promise<ProviderExchangeResponse> {
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return (await response.json()) as ProviderExchangeResponse;
}

export async function getSessionResponse(): Promise<SessionResponse> {
  const response = await fetch('/api/auth/session', {
    cache: 'no-store',
    credentials: 'same-origin',
  });

  return parseSessionResponse(response);
}

export async function getSession(): Promise<SessionResponse['session']> {
  return (await getSessionResponse()).session;
}

export async function createDemoSessionResponse(
  input: CreateDemoSessionInput,
): Promise<SessionResponse> {
  const response = await fetch('/api/auth/demo-login', {
    body: JSON.stringify(input),
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });

  return parseSessionResponse(response);
}

export async function createDemoSession(
  input: CreateDemoSessionInput,
): Promise<SessionResponse['session']> {
  return (await createDemoSessionResponse(input)).session;
}

export async function exchangeDemoProvider(
  input: ProviderExchangeInput,
): Promise<ProviderExchangeResponse> {
  const response = await fetch('/api/auth/provider-exchange', {
    body: JSON.stringify(input),
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });

  return parseProviderExchangeResponse(response);
}

export async function deleteSession(): Promise<void> {
  const response = await fetch('/api/auth/session', {
    credentials: 'same-origin',
    method: 'DELETE',
  });

  await parseSessionResponse(response);
}
