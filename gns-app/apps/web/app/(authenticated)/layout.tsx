import type { ReactNode } from 'react';

import { AppShell } from './shell/app-shell';

export default function AuthenticatedLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <AppShell>{children}</AppShell>;
}
