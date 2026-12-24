import CavalePage, { cavaleMetadata } from '@/components/cavale/CavalePage';

export const metadata = cavaleMetadata('en');

export default function Page() {
  return <CavalePage lang="en" />;
}
