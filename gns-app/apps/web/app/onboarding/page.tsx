import { OnboardingPage } from './page-client';

type OnboardingProps = {
  searchParams: Promise<{
    provider?: string;
  }>;
};

export default async function AppOnboardingPage({
  searchParams,
}: OnboardingProps) {
  const { provider = 'discord' } = await searchParams;

  return <OnboardingPage provider={provider} />;
}
