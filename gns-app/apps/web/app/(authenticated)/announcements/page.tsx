import {
  ANNOUNCEMENTS,
  AnnouncementRow,
  SupportPageHeader,
  SupportingPageShell,
} from '../supporting-content';

export default function AnnouncementsPage() {
  return (
    <SupportingPageShell>
      <SupportPageHeader
        code="OPS · 01"
        eyebrow="ANNOUNCEMENTS"
        meta={`총 ${ANNOUNCEMENTS.length}건`}
        summary="서비스 운영 · 정책 개정 · 점검 · 업데이트 · 이벤트 공지가 모두 모이는 단일 채널이에요."
        title="공지사항"
      />

      <div className="mb-4 flex gap-1.5 overflow-x-auto">
        {['전체', '업데이트', '정책', '점검', '이벤트'].map((label, index) => (
          <span
            className={[
              'chip shrink-0',
              index === 0
                ? 'border-ink bg-ink text-paper'
                : 'border-line-2 bg-paper-hi text-ink',
            ].join(' ')}
            key={label}
          >
            {label}
          </span>
        ))}
      </div>

      <section className="surface overflow-hidden">
        {ANNOUNCEMENTS.map((item) => (
          <AnnouncementRow item={item} key={item.id} />
        ))}
      </section>

      <div className="mono mt-6 text-center text-[10px] tracking-[0.06em] text-ink-3">
        RSS 구독 · 이메일 요약 · 정책 변경은 최소 7일 전 공지
      </div>
    </SupportingPageShell>
  );
}
