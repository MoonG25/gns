import { cookies } from 'next/headers';
import { buildExperienceFromSession } from '@gns/msw/mock-auth';

import { getSessionFromCookieStore } from '../../../lib/auth/session';
import { ProfilePageClient } from './page-client';

export default async function ProfilePage() {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    return null;
  }

  return (
    <ProfilePageClient
      experience={buildExperienceFromSession(session).profile}
      session={session}
    />
  );
}
