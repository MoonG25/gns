import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Noto_Sans_KR, Space_Grotesk } from 'next/font/google';

import './globals.css';

const pretendardFallback = Noto_Sans_KR({
  subsets: ['latin'],
  variable: '--font-pretendard',
  weight: ['400', '500', '600', '700'],
});

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  title: 'GNS Web',
  description: 'GNS user app',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html lang="ko">
      <body className={`${pretendardFallback.variable} ${displayFont.variable} ${monoFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
