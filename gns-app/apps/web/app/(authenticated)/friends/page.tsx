import { cookies } from 'next/headers';
import { buildExperienceFromSession } from '@gns/msw/mock-auth';

import { getSessionFromCookieStore } from '../../../lib/auth/session';
import { FriendsPageClient } from './page-client';

export default async function FriendsPage() {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    return null;
  }

  return (
    <FriendsPageClient
      experience={buildExperienceFromSession(session).friends}
      session={session}
    />
  );
}
