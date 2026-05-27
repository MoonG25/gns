import { cookies } from 'next/headers';

import { getSessionFromCookieStore } from '../../../lib/auth/session';
import { FriendsPageClient } from './page-client';

export default async function FriendsPage() {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    return null;
  }

  return <FriendsPageClient session={session} />;
}
