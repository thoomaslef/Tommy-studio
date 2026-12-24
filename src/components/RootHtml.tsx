import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import '@/app/globals.css';

const inter = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

/** Document commun aux mises en page racines : une par langue, pour que <html lang> soit juste. */
export default function RootHtml({ lang, children }: { lang: 'fr' | 'en'; children: ReactNode }) {
  return (
    <html lang={lang} className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full w-full bg-background text-foreground">{children}</body>
    </html>
  );
}
