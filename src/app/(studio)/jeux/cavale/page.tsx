import CavalePage, { cavaleMetadata } from '@/components/cavale/CavalePage';

export const metadata = cavaleMetadata('fr');

export default function Page() {
  return <CavalePage lang="fr" />;
}
