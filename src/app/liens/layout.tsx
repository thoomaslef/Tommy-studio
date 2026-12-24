import type { Metadata } from 'next';
import RootHtml from '@/components/RootHtml';

export const metadata: Metadata = { metadataBase: new URL('https://www.tommy-studio.pro') };

export default function LiensLayout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="fr">{children}</RootHtml>;
}
