import { notFound } from 'next/navigation';

import {
  POLICY_DOCS,
  PolicyDocPage,
  type PolicyKind,
} from '../../supporting-content';

type PolicyPageProps = {
  params: Promise<{ kind: string }>;
};

function isPolicyKind(kind: string): kind is PolicyKind {
  return (
    kind === 'terms' ||
    kind === 'privacy' ||
    kind === 'community' ||
    kind === 'youth'
  );
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { kind } = await params;

  if (!isPolicyKind(kind)) {
    notFound();
  }

  return <PolicyDocPage doc={POLICY_DOCS[kind]} />;
}
