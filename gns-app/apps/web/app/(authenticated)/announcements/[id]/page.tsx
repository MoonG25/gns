import Link from 'next/link';
import { notFound } from 'next/navigation';

import {
  ANNOUNCEMENTS,
  SupportPageHeader,
  SupportingPageShell,
} from '../../supporting-content';

type AnnouncementDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AnnouncementDetailPage({
  params,
}: AnnouncementDetailPageProps) {
  const { id } = await params;
  const fallback =
    ANNOUNCEMENTS.find((announcement) => announcement.id === 'A-0091') ??
    ANNOUNCEMENTS[0];

  if (!fallback) {
    notFound();
  }

  const item =
    ANNOUNCEMENTS.find((announcement) => announcement.id === id) ?? fallback;

  return (
    <SupportingPageShell>
      <SupportPageHeader
        code={`ANNOUNCEMENTS / ${item.id}`}
        eyebrow={item.label.toUpperCase()}
        meta={`${item.date} 발행 · 1,847 viewed`}
        summary="서비스 운영 변경이 실제 사용 흐름에 어떤 영향을 주는지 미리 안내합니다."
        title={item.title}
      />

      <article className="surface p-5 md:p-7">
        <p className="text-[15px] leading-7 text-ink-2">
          6월 1일 새벽 3시부터 매칭 알고리즘이 v2로 업데이트돼요. 같은 게임 ·
          비슷한 시간대 활동 패턴을 가진 사람을 우선 추천해, 빈 자리 채우는
          시간이 평균 40% 줄어들 예정입니다.
        </p>

        <section className="mt-7 border-t border-line-2 pt-5">
          <h2 className="display text-xl font-bold tracking-[-0.01em]">
            달라지는 점
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-2">
            <li>
              <b className="text-ink">로비 추천 순서 개선</b> — 자주 함께 한
              멤버, 비슷한 활동 시간대 우선
            </li>
            <li>
              <b className="text-ink">관심 게임 가중치</b> — 마이페이지에 설정한
              관심 게임이 상위 노출
            </li>
            <li>
              <b className="text-ink">모집 마감 임박 부스트</b> — 마감 임박 방이
              자동으로 상단 이동
            </li>
          </ul>
        </section>

        <section className="mt-7 border-t border-line-2 pt-5">
          <h2 className="display text-xl font-bold tracking-[-0.01em]">
            유지되는 점
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-ink-2">
            <li>기존 방의 코드 / 멤버 / 채팅은 그대로 유지</li>
            <li>필터와 검색은 동일하게 작동</li>
            <li>알고리즘 비활성화 옵션은 마이페이지에서 제공 예정</li>
          </ul>
        </section>

        <div className="mt-7 border border-warn bg-[color-mix(in_srgb,var(--warn)_6%,var(--paper-hi))] p-4">
          <div className="mono caps mb-1 text-[10px] tracking-[0.14em] text-warn">
            점검 안내
          </div>
          <p className="m-0 text-[13px] leading-6 text-ink-2">
            적용을 위해 <b className="text-ink">6월 1일 03:00-06:00 KST</b>{' '}
            3시간 점검 예정이에요. 점검 중에는 새 방 생성과 코드 입장이
            불가하고, 모집 중인 방의 채팅은 읽기만 가능해요.
          </p>
        </div>
      </article>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center">
        <Link className="gns-btn ghost justify-center" href="/announcements">
          ← 목록으로
        </Link>
        <button className="gns-btn ghost justify-center" type="button">
          PDF 저장
        </button>
        <span className="mono sm:ml-auto text-[10px] tracking-[0.06em] text-ink-3">
          도움이 됐나요? 👍 142 · 👎 3
        </span>
      </div>
    </SupportingPageShell>
  );
}
