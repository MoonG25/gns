import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';

import { readAuthSession } from '../../lib/auth/service';
import { AppShell } from './shell/app-shell';

export default async function AuthenticatedLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const { session } = readAuthSession(await cookies());

  if (!session) {
    redirect('/');
  }

  return <AppShell session={session}>{children}</AppShell>;
}
