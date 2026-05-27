import { cookies } from 'next/headers';

import { getSessionFromCookieStore } from '../../../lib/auth/session';
import { LobbyPlaceholder } from './placeholder';

export default async function LobbyPage() {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    return null;
  }

  return <LobbyPlaceholder session={session} />;
}
