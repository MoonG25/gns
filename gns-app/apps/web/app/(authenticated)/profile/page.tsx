import { cookies } from 'next/headers';

import { getSessionFromCookieStore } from '../../../lib/auth/session';
import { ProfilePageClient } from './page-client';

export default async function ProfilePage() {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    return null;
  }

  return <ProfilePageClient session={session} />;
}
