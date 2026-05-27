import { CallbackFlow } from './page-client';

type CallbackPageProps = {
  params: Promise<{
    provider: string;
  }>;
  searchParams: Promise<{
    scenario?: 'existing' | 'failed' | 'new' | 'suspended';
  }>;
};

export default async function CallbackPage({
  params,
  searchParams,
}: CallbackPageProps) {
  const { provider } = await params;
  const { scenario = 'new' } = await searchParams;

  return <CallbackFlow provider={provider} scenario={scenario} />;
}
