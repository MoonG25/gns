import { cookies } from 'next/headers';

import { readAuthSession } from '../../../lib/auth/service';
import { LobbyPlaceholder } from './placeholder';

export default async function LobbyPage() {
  const { experience, session } = readAuthSession(await cookies());

  if (!experience || !session) {
    return null;
  }

  return <LobbyPlaceholder experience={experience.lobby} session={session} />;
}
