import { ConsentPage } from './page-client';

type ConsentProps = {
  searchParams: Promise<{
    provider?: string;
  }>;
};

export default async function AuthConsentPage({ searchParams }: ConsentProps) {
  const { provider = 'discord' } = await searchParams;

  return <ConsentPage provider={provider} />;
}
