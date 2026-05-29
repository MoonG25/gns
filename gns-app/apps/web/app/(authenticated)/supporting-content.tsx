import Link from 'next/link';
import type { ReactNode } from 'react';

export type AnnouncementKind = 'event' | 'maint' | 'patch' | 'policy';

export type AnnouncementItem = {
  date: string;
  highlight?: boolean;
  id: string;
  kind: AnnouncementKind;
  label: string;
  title: string;
};

export type PolicyKind = 'community' | 'privacy' | 'terms' | 'youth';

type PolicyArticle = {
  body: ReactNode;
  title: string;
};

type PolicyDoc = {
  articles: PolicyArticle[];
  code: string;
  effective: string;
  ix: string;
  summary: string;
  title: string;
  version: string;
};

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    date: '2026-05-20',
    id: 'A-0104',
    kind: 'policy',
    label: '정책',
    title: '14세 미만 보호 정책 강화',
  },
  {
    date: '2026-05-18',
    id: 'A-0101',
    kind: 'event',
    label: '이벤트',
    title: '신고 평균 처리 시간 6h 달성 안내',
  },
  {
    date: '2026-05-15',
    id: 'A-0097',
    kind: 'event',
    label: '이벤트',
    title: '여름 5스택 챌린지 시작',
  },
  {
    date: '2026-05-08',
    highlight: true,
    id: 'A-0091',
    kind: 'patch',
    label: '업데이트',
    title: '매칭 알고리즘 v2 적용 예고',
  },
  {
    date: '2026-04-25',
    id: 'A-0084',
    kind: 'maint',
    label: '점검',
    title: '점검 안내 · 4월 28일 03시-05시',
  },
  {
    date: '2026-04-15',
    id: 'A-0079',
    kind: 'policy',
    label: '정책',
    title: '약관 개정 안내 (v1.0)',
  },
  {
    date: '2026-04-02',
    id: 'A-0071',
    kind: 'patch',
    label: '업데이트',
    title: '비공개방 코드 시스템 도입',
  },
];

export const SUPPORT_CATEGORIES = [
  {
    desc: '로그인 실패 · 계정 복구 · 소셜 연결 문제',
    ix: '01',
    title: '계정 / 로그인',
  },
  {
    danger: true,
    desc: '경고 / 정지 결정에 대한 재검토 요청',
    ix: '02',
    title: '제재 이의신청',
  },
  {
    desc: '예상과 다르게 동작하는 부분',
    ix: '03',
    title: '버그 / 오류',
  },
  {
    desc: '운영 / 정책 / 기능에 대한 질문',
    ix: '04',
    title: '서비스 문의',
  },
  {
    desc: '위에 해당하지 않는 모든 문의',
    ix: '05',
    title: '기타',
  },
];

export const POLICY_LINKS: Array<{
  href: string;
  ix: string;
  label: string;
  meta: string;
}> = [
  {
    href: '/policy/terms',
    ix: '01',
    label: '이용약관',
    meta: 'v1.0 · 서비스 이용 규칙',
  },
  {
    href: '/policy/privacy',
    ix: '02',
    label: '개인정보 처리방침',
    meta: 'v1.0 · 수집/보관/권리',
  },
  {
    href: '/policy/community',
    ix: '03',
    label: '운영정책',
    meta: '신고 · 제재 기준',
  },
  {
    href: '/policy/youth',
    ix: '04',
    label: '청소년 보호 정책',
    meta: '14세 미만 · 보호 책임자',
  },
];

function TonePill({
  children,
  kind = 'event',
}: {
  children: string;
  kind?: AnnouncementKind;
}) {
  const className =
    kind === 'policy'
      ? 'bg-ink text-paper'
      : kind === 'maint'
        ? 'bg-warn text-ink'
        : kind === 'patch'
          ? 'bg-accent text-accent-on'
          : 'bg-paper-2 text-ink-2';

  return (
    <span
      className={[
        'mono caps inline-flex min-w-[60px] justify-center px-2 py-1 text-[9px] font-bold tracking-[0.14em]',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}

export function SupportPageHeader({
  code,
  eyebrow,
  meta,
  summary,
  title,
}: {
  code: string;
  eyebrow: string;
  meta?: string;
  summary: string;
  title: string;
}) {
  return (
    <header className="mb-7 border-t-2 border-ink pt-3">
      <div className="mb-6 flex items-baseline gap-4">
        <p className="mono caps text-[10px] tracking-[0.18em] text-ink-3">
          <b className="text-ink">{code}</b> · {eyebrow}
        </p>
        {meta ? (
          <p className="mono ml-auto text-right text-[10px] tracking-[0.08em] text-ink-3">
            {meta}
          </p>
        ) : null}
      </div>
      <h1 className="display max-w-3xl text-[34px] font-bold leading-[1.04] tracking-[-0.02em] text-ink md:text-[44px]">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-2">{summary}</p>
    </header>
  );
}

export function SupportingPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[calc(100vh-60px)] bg-bg bg-[repeating-linear-gradient(0deg,var(--line-3)_0_1px,transparent_1px_32px),repeating-linear-gradient(90deg,var(--line-3)_0_1px,transparent_1px_32px)] text-ink">
      <div className="mx-auto w-full max-w-[940px] px-page py-10 md:px-10 md:py-12">
        {children}
      </div>
    </div>
  );
}

export function AnnouncementRow({ item }: { item: AnnouncementItem }) {
  return (
    <Link
      className={[
        'flex min-h-16 items-center gap-3 border-b border-line-3 px-4 py-3 transition last:border-b-0 hover:bg-paper-hi',
        item.highlight
          ? 'bg-[color-mix(in_srgb,var(--accent)_4%,var(--paper))]'
          : 'bg-paper',
      ].join(' ')}
      href={`/announcements/${item.id}`}
    >
      <TonePill kind={item.kind}>{item.label}</TonePill>
      <span className="min-w-0 flex-1 text-[13px] font-semibold md:text-sm">
        {item.title}
      </span>
      {item.highlight ? (
        <span className="mono hidden border border-accent px-1.5 py-0.5 text-[9px] font-bold tracking-[0.12em] text-accent sm:inline-flex">
          NEW
        </span>
      ) : null}
      <span className="mono hidden text-[10px] tracking-[0.06em] text-ink-3 sm:block">
        {item.date}
      </span>
      <span className="text-ink-3">→</span>
    </Link>
  );
}

export function PolicyDocPage({ doc }: { doc: PolicyDoc }) {
  return (
    <SupportingPageShell>
      <SupportPageHeader
        code={doc.ix}
        eyebrow={doc.code}
        meta={`${doc.version} · 시행 ${doc.effective}`}
        summary={doc.summary}
        title={doc.title}
      />

      <div className="grid gap-8 md:grid-cols-[190px_minmax(0,1fr)]">
        <aside className="h-fit border-t border-ink pt-3 md:sticky md:top-24">
          <div className="mono caps mb-3 text-[9px] tracking-[0.16em] text-ink-3">
            목차
          </div>
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {doc.articles.map((article, index) => (
              <li
                className="mono flex gap-2 text-[11px] leading-5"
                key={article.title}
              >
                <span className="min-w-8 text-ink-3">
                  §{String(index + 1).padStart(2, '0')}
                </span>
                <span className={index === 0 ? 'font-semibold' : 'text-ink-2'}>
                  {article.title}
                </span>
              </li>
            ))}
          </ol>
        </aside>

        <article className="min-w-0">
          {doc.articles.map((article, index) => (
            <section
              className="mb-8 border-t border-line-2 pt-4"
              key={article.title}
            >
              <div className="mono caps mb-1 text-[10px] tracking-[0.14em] text-ink-3">
                §{String(index + 1).padStart(2, '0')} · ARTICLE
              </div>
              <h2 className="display mb-3 text-xl font-bold tracking-[-0.01em]">
                {article.title}
              </h2>
              <div className="text-[13px] leading-7 text-ink-2">
                {article.body}
              </div>
            </section>
          ))}

          <footer className="mt-8 flex flex-col gap-3 border-t-2 border-ink pt-4 sm:flex-row sm:items-center">
            <p className="mono flex-1 text-[10px] leading-5 tracking-[0.06em] text-ink-3">
              개정 이력은 운영정책 §부칙 참조
              <br />본 문서는 한국어를 정본으로 합니다
            </p>
            <Link className="gns-btn ghost justify-center" href="/profile">
              ← 마이페이지
            </Link>
            <Link className="gns-btn primary justify-center" href="/support">
              문의하기 →
            </Link>
          </footer>
        </article>
      </div>
    </SupportingPageShell>
  );
}

export const POLICY_DOCS: Record<PolicyKind, PolicyDoc> = {
  community: {
    articles: [
      {
        body: (
          <p>
            GNS는 게임을 좋아하는 사람들이 부담 없이 만나, 한 게임만 즐겁게
            함께하고, 좋으면 다시 만나는 가벼운 만남의 장입니다.
          </p>
        ),
        title: '우리가 만들고 싶은 공간',
      },
      {
        body: (
          <ul className="m-0 list-disc pl-5">
            <li>욕설·차별·혐오 표현</li>
            <li>도배·스팸·광고</li>
            <li>사기·금전 요구 또는 계정 거래</li>
            <li>미성년자 대상 부적절 접근</li>
            <li>개인정보 노출 강요</li>
          </ul>
        ),
        title: '금지 행위',
      },
      {
        body: (
          <div className="grid gap-2 sm:grid-cols-4">
            {[
              ['1', '경고', '알림 1회'],
              ['2', '7일 정지', '로그인 차단'],
              ['3', '30일 정지', '계정 격리'],
              ['4', '영구 정지', '재가입 차단'],
            ].map(([step, title, desc]) => (
              <div className="border border-line-2 p-3" key={step}>
                <div className="mono text-[9px] text-ink-3">STEP {step}</div>
                <div className="mt-1 text-sm font-bold text-ink">{title}</div>
                <div className="mt-1 text-[10px] text-ink-3">{desc}</div>
              </div>
            ))}
          </div>
        ),
        title: '제재 단계',
      },
      {
        body: (
          <p>
            모든 신고는 익명으로 처리됩니다. 운영팀은 평균 6시간 이내에
            검토하며, 결과는 신고자와 신고 대상에게 알림으로 안내합니다.
          </p>
        ),
        title: '신고와 검토',
      },
      {
        body: (
          <p>
            제재 결정에 동의하지 않는다면 마이페이지 → 신고 내역에서 7일 이내에
            이의신청할 수 있습니다.
          </p>
        ),
        title: '이의신청',
      },
    ],
    code: 'COMMUNITY GUIDELINES',
    effective: '2026-06-01',
    ix: 'POLICY · 03',
    summary:
      '신고와 제재의 근거가 되는 문서입니다. 무엇이 안 되는지, 어떤 절차로 처리되는지 정리했습니다.',
    title: '운영정책',
    version: 'v1.0',
  },
  privacy: {
    articles: [
      {
        body: (
          <ul className="m-0 list-disc pl-5">
            <li>회원가입시: 닉네임, 이메일, 소셜 로그인 ID</li>
            <li>서비스 이용 중: 접속 로그, IP, 기기 정보, 방 이력</li>
            <li>선택 입력: 자기소개, 연동 게임 ID</li>
          </ul>
        ),
        title: '수집하는 개인정보 항목',
      },
      {
        body: (
          <p>
            회원 식별, 매칭 서비스 제공, 부정 이용 방지, 신고 처리, 서비스 개선
            통계 분석을 위해 개인정보를 처리합니다.
          </p>
        ),
        title: '개인정보의 수집 및 이용목적',
      },
      {
        body: (
          <p>
            회원 정보는 탈퇴시까지 보유하며, 탈퇴 후에는 부정 이용 방지를 위해
            닉네임과 가입 이메일을 30일간 별도 보관 후 파기합니다.
          </p>
        ),
        title: '개인정보의 보유 및 이용기간',
      },
      {
        body: (
          <p>
            회사는 회원의 개인정보를 외부에 제공하지 않습니다. 다만 법령에 따른
            적법한 절차가 있는 경우에 한해 제공할 수 있습니다.
          </p>
        ),
        title: '개인정보의 제3자 제공',
      },
      {
        body: (
          <div className="surface-hi p-4">
            <p className="mono m-0 text-[11px] leading-6 text-ink-2">
              성명 · 김GNS
              <br />
              직책 · 개인정보 보호 책임자
              <br />
              이메일 · privacy@gns.app
              <br />
              문의 시간 · 평일 10:00-18:00 KST
            </p>
          </div>
        ),
        title: '개인정보 보호 책임자',
      },
    ],
    code: 'PRIVACY POLICY',
    effective: '2026-06-01',
    ix: 'POLICY · 02',
    summary:
      'GNS가 수집하는 정보, 사용 목적, 보관 기간, 그리고 회원이 가진 권리를 정리한 문서입니다.',
    title: '개인정보 처리방침',
    version: 'v1.0',
  },
  terms: {
    articles: [
      {
        body: (
          <p>
            본 약관은 GNS가 제공하는 임시 게임방 매칭 서비스를 이용함에 있어
            회사와 회원 간의 권리·의무 및 책임사항을 규정합니다.
          </p>
        ),
        title: '목적',
      },
      {
        body: (
          <ul className="m-0 list-disc pl-5">
            <li>회원: 본 약관에 동의하고 가입한 자</li>
            <li>방: 모집 1시간 · 유지 24시간의 임시 매칭 공간</li>
            <li>방장: 방을 생성한 회원</li>
          </ul>
        ),
        title: '정의',
      },
      {
        body: (
          <p>
            회사는 약관을 서비스 초기 화면 및 마이페이지에 게시하며, 개정 시
            시행일과 개정 사유를 사전에 공지합니다.
          </p>
        ),
        title: '약관의 게시와 개정',
      },
      {
        body: (
          <p>
            회사는 임시 게임방 생성·참여, 모집 기간 채팅, 방 종료 후 24시간
            교신, 외부 게임 ID 연동을 제공합니다.
          </p>
        ),
        title: '서비스의 제공 및 변경',
      },
      {
        body: (
          <p>
            회원은 타인의 정보 도용, 욕설·비방, 외부 거래, 미성년자 대상 부적절
            행위, 회사 운영 방해를 해서는 안 됩니다.
          </p>
        ),
        title: '회원의 의무',
      },
    ],
    code: 'TERMS OF SERVICE',
    effective: '2026-06-01',
    ix: 'POLICY · 01',
    summary:
      'GNS 서비스를 사용하기 위해 알아야 할 기본 규칙입니다. 회원이 되기 전과 큰 변경이 있을 때 확인해 주세요.',
    title: '이용약관',
    version: 'v1.0',
  },
  youth: {
    articles: [
      {
        body: (
          <p>
            GNS는 정보통신망법 및 개인정보보호법에 따라 만 14세 미만의 가입을
            받지 않습니다.
          </p>
        ),
        title: '14세 미만 가입 차단',
      },
      {
        body: (
          <p>
            욕설·음란·도박·외부 거래 표현을 자동 필터링하며, 신고가 접수된
            콘텐츠는 우선 검토합니다.
          </p>
        ),
        title: '청소년 유해 정보로부터의 보호',
      },
      {
        body: (
          <div className="surface-hi p-4">
            <p className="mono m-0 text-[11px] leading-6 text-ink-2">
              성명 · 박GNS
              <br />
              직책 · 청소년 보호 책임자
              <br />
              이메일 · youth@gns.app
              <br />
              전화 · 02-XXXX-XXXX
            </p>
          </div>
        ),
        title: '청소년 보호 책임자',
      },
      {
        body: (
          <ul className="m-0 list-disc pl-5">
            <li>방송통신심의위원회 · 1377</li>
            <li>경찰청 사이버수사국 · 182</li>
            <li>한국지능정보사회진흥원 인터넷윤리팀</li>
          </ul>
        ),
        title: '관련 기관',
      },
    ],
    code: 'YOUTH PROTECTION',
    effective: '2026-06-01',
    ix: 'POLICY · 04',
    summary:
      '만 14세 미만 가입 차단과 청소년 보호 책임자 정보를 명시하고, 청소년이 안전하게 이용할 수 있도록 돕는 정책입니다.',
    title: '청소년 보호 정책',
    version: 'v1.0',
  },
};
