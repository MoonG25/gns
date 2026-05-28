import { resolveDemoAuthScenario } from '@gns/types';

import { CallbackFlow } from './page-client';

type CallbackPageProps = {
  params: Promise<{
    provider: string;
  }>;
  searchParams: Promise<{
    redirectTo?: string;
    scenario?: string;
  }>;
};

export default async function CallbackPage({
  params,
  searchParams,
}: CallbackPageProps) {
  const { provider } = await params;
  const { redirectTo, scenario = 'new' } = await searchParams;

  return (
    <CallbackFlow
      provider={provider}
      redirectTo={redirectTo}
      scenario={resolveDemoAuthScenario(scenario)}
    />
  );
}
