import { OnboardingPage } from './page-client';

type OnboardingProps = {
  searchParams: Promise<{
    provider?: string;
    redirectTo?: string;
  }>;
};

export default async function AppOnboardingPage({
  searchParams,
}: OnboardingProps) {
  const { provider = 'discord', redirectTo } = await searchParams;

  return <OnboardingPage provider={provider} redirectTo={redirectTo} />;
}
