import { cookies } from 'next/headers';

import { readAuthSession } from '../../../lib/auth/service';
import { FriendsPageClient } from './page-client';

export default async function FriendsPage() {
  const { experience, session } = readAuthSession(await cookies());

  if (!experience || !session) {
    return null;
  }

  return (
    <FriendsPageClient experience={experience.friends} session={session} />
  );
}
