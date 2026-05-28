import { cookies } from 'next/headers';
import { buildExperienceFromSession } from '@gns/msw/mock-auth';

import { getSessionFromCookieStore } from '../../../lib/auth/session';
import { LobbyPlaceholder } from './placeholder';

export default async function LobbyPage() {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    return null;
  }

  return (
    <LobbyPlaceholder
      experience={buildExperienceFromSession(session).lobby}
      session={session}
    />
  );
}
