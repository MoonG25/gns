import Link from 'next/link';

import {
  POLICY_LINKS,
  SUPPORT_CATEGORIES,
  SupportPageHeader,
  SupportingPageShell,
} from '../supporting-content';

export default function SupportPage() {
  return (
    <SupportingPageShell>
      <SupportPageHeader
        code="OPS · 02"
        eyebrow="SUPPORT"
        meta="평균 응답 6h · 평일 KST"
        summary="신고와는 다른 채널입니다. 계정 복구 · 버그 · 제재 이의신청 · 서비스 문의는 여기서 받아요."
        title="어떻게 도와드릴까요?"
      />

      <section className="mb-6">
        <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
          1 · 문의 종류
        </div>
        <div className="grid gap-2 md:grid-cols-2">
          {SUPPORT_CATEGORIES.map((category) => (
            <button
              className={[
                'surface p-4 text-left transition hover:bg-paper-hi',
                category.danger ? 'border-danger' : '',
              ].join(' ')}
              key={category.ix}
              type="button"
            >
              <div
                className={[
                  'mono caps mb-1 text-[9px] tracking-[0.14em]',
                  category.danger ? 'text-danger' : 'text-ink-3',
                ].join(' ')}
              >
                {category.ix} {'//'}
              </div>
              <div
                className={[
                  'text-[13px] font-semibold',
                  category.danger ? 'text-danger' : 'text-ink',
                ].join(' ')}
              >
                {category.title}
              </div>
              <div className="mt-1 text-[11px] leading-5 text-ink-3">
                {category.desc}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="surface mb-6 p-5">
        <div className="mono caps mb-3 text-[10px] tracking-[0.16em] text-ink-3">
          2 · 내용
        </div>
        <div className="grid gap-4">
          <label>
            <span className="mono caps mb-1.5 block text-[10px] tracking-[0.14em] text-ink-3">
              제목
            </span>
            <input
              className="min-h-11 w-full border border-line-2 bg-paper-hi px-3 text-sm outline-none focus:border-ink"
              placeholder="한 줄로 요약해 주세요"
            />
          </label>
          <label>
            <span className="mono caps mb-1.5 block text-[10px] tracking-[0.14em] text-ink-3">
              상세 설명
            </span>
            <textarea
              className="min-h-[120px] w-full resize-none border border-line-2 bg-paper-hi px-3 py-3 text-sm outline-none focus:border-ink"
              placeholder="언제, 어떤 상황에서, 무엇이 예상과 달랐는지 적어주세요."
            />
          </label>
          <div>
            <span className="mono caps mb-1.5 block text-[10px] tracking-[0.14em] text-ink-3">
              첨부 파일 <span className="font-normal">(선택 · 최대 5MB)</span>
            </span>
            <button
              className="flex min-h-11 w-full items-center gap-2 border border-line-2 bg-paper-hi px-3 text-left text-sm text-ink-3"
              type="button"
            >
              <span>📎</span>
              파일을 끌어다 놓거나 클릭해서 선택
            </button>
          </div>
        </div>
      </section>

      <section className="surface-hi mb-6 border-line-2 p-4">
        <p className="m-0 text-xs leading-6 text-ink-2">
          많은 문의는{' '}
          <Link className="font-semibold text-ink underline" href="/profile">
            약관 · 도움말
          </Link>
          에서 즉시 답을 찾을 수 있어요. 제재 이의신청은 신고 내역의 신고 번호를
          함께 적어주세요.
        </p>
      </section>

      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center">
        <Link className="gns-btn ghost justify-center" href="/profile">
          ← 마이페이지
        </Link>
        <span className="mono flex-1 text-[10px] leading-5 tracking-[0.06em] text-ink-3">
          접수 후 이메일로 안내드려요 · 평균 응답 시간 6시간
        </span>
        <button className="gns-btn primary justify-center" type="button">
          문의 보내기 →
        </button>
      </div>

      <section>
        <div className="mono caps mb-2 text-[10px] tracking-[0.16em] text-ink-3">
          관련 정책
        </div>
        <div className="grid gap-2 md:grid-cols-4">
          {POLICY_LINKS.map((item) => (
            <Link
              className="surface-hi p-3 hover:bg-paper"
              href={item.href}
              key={item.href}
            >
              <div className="mono caps text-[9px] tracking-[0.14em] text-ink-3">
                {item.ix} {'//'}
              </div>
              <div className="mt-1 text-sm font-semibold">{item.label}</div>
              <div className="mono mt-1 text-[10px] leading-4 text-ink-3">
                {item.meta}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SupportingPageShell>
  );
}
