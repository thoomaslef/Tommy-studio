import CavalePrivacy, { cavalePrivacyMetadata } from '@/components/cavale/CavalePrivacy';

export const metadata = cavalePrivacyMetadata('en');

export default function Page() {
  return <CavalePrivacy lang="en" />;
}
