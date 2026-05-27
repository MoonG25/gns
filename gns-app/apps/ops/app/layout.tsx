import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GNS Ops',
  description: 'GNS operations console',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
