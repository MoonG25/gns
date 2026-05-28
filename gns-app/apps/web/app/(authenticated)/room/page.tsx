import { cookies } from 'next/headers';

import { readAuthSession } from '../../../lib/auth/service';
import { RoomPageClient } from './page-client';

export default async function RoomPage() {
  const { session } = readAuthSession(await cookies());

  if (!session) {
    return null;
  }

  return <RoomPageClient session={session} />;
}
