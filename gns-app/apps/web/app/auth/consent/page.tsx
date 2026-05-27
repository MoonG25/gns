import { ConsentPage } from './page-client';

type ConsentProps = {
  searchParams: Promise<{
    provider?: string;
    redirectTo?: string;
  }>;
};

export default async function AuthConsentPage({ searchParams }: ConsentProps) {
  const { provider = 'discord', redirectTo } = await searchParams;

  return <ConsentPage provider={provider} redirectTo={redirectTo} />;
}
