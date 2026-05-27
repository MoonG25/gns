import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { ReactNode } from 'react';

import { getSessionFromCookieStore } from '../../lib/auth/session';
import { AppShell } from './shell/app-shell';

export default async function AuthenticatedLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  const session = getSessionFromCookieStore(await cookies());

  if (!session) {
    redirect('/');
  }

  return <AppShell session={session}>{children}</AppShell>;
}
