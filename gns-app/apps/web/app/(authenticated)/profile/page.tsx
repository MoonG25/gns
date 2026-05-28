import { cookies } from 'next/headers';

import { readAuthSession } from '../../../lib/auth/service';
import { ProfilePageClient } from './page-client';

export default async function ProfilePage() {
  const { experience, session } = readAuthSession(await cookies());

  if (!experience || !session) {
    return null;
  }

  return (
    <ProfilePageClient experience={experience.profile} session={session} />
  );
}
