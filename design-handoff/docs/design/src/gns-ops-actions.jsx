// GNS Ops Console — Operator actions + remaining screens.

// ═══════════════════════════════════════════════════════════════
// ANNOUNCEMENTS
// ═══════════════════════════════════════════════════════════════

function OpsAnnouncementsScreen() {
  return (
    <OpsShell active="announcements">
      <OpsPageHeader
        ix="03 // ANNOUNCEMENTS"
        title="공지 / 배너"
        sub="활성 3건 · 발행 예약 1건"
        actions={<button className="btn primary">＋ 새 공지 작성</button>}
      />

      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>

        {/* Composer */}
        <div>
          <OpsSection title="새 공지 작성" hint="DRAFT · 자동 저장 12:38">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', padding: 20,
              display: 'flex', flexDirection: 'column', gap: 16 }}>

              <div>
                <FieldLabel>제목</FieldLabel>
                <div className="input" style={{ fontSize: 14, fontWeight: 600 }}>매칭 알고리즘 v2 적용 안내</div>
                <Hint right="18/40">로비 배너에 한 줄로 표시돼요</Hint>
              </div>

              <div>
                <FieldLabel>본문</FieldLabel>
                <div className="input" style={{ minHeight: 120, lineHeight: 1.6, fontSize: 13, color: 'var(--ink-2)' }}>
                  6월 1일 오전 3시부터 매칭 알고리즘 v2가 적용됩니다.<br/>
                  같은 게임 · 비슷한 시간대에 활동하는 사람을 우선 추천해, 빈 자리 채우는 시간이 평균 40% 줄어들 거예요.<br/><br/>
                  영향: 일부 방의 추천 순서가 바뀝니다. 기존 방은 그대로 유지됩니다.
                </div>
                <Hint right="142/2000">마크다운 지원 · 줄바꿈 보존</Hint>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div>
                  <FieldLabel>채널</FieldLabel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {[
                      { l: '로비 배너 (접기 가능)', on: true },
                      { l: '풀스크린 인터스티셜', on: false },
                      { l: '방 내부 토스트', on: false },
                      { l: '이메일 (수신 동의자)', on: true },
                    ].map(c => (
                      <div key={c.l} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px',
                        background: c.on ? 'var(--paper-hi)' : 'transparent', border: '1px solid var(--line-3)' }}>
                        <CB on={c.on} />
                        <span style={{ fontSize: 12 }}>{c.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <FieldLabel>대상</FieldLabel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {[
                      { l: '전체 회원', on: true, c: '12,481' },
                      { l: '활성 회원 (지난 7일)', on: false, c: '4,820' },
                      { l: '신규 가입자 (7일 이내)', on: false, c: '1,084' },
                    ].map(t => (
                      <div key={t.l} style={{ padding: '6px 8px', display: 'flex', alignItems: 'center', gap: 8,
                        background: t.on ? 'var(--ink)' : 'var(--paper-hi)', color: t.on ? 'var(--paper)' : 'var(--ink)',
                        border: '1px solid var(--line-3)' }}>
                        <span style={{
                          width: 10, height: 10, borderRadius: '50%',
                          border: `2px solid ${t.on ? 'var(--paper)' : 'var(--ink-3)'}`,
                          background: t.on ? 'var(--paper)' : 'transparent',
                        }}/>
                        <span style={{ flex: 1, fontSize: 12 }}>{t.l}</span>
                        <span className="mono" style={{ fontSize: 10, opacity: 0.7, letterSpacing: '0.04em' }}>{t.c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <FieldLabel>발행 시점</FieldLabel>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div style={{ padding: 12, border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid var(--ink-3)' }}/>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>지금 발행</span>
                    </div>
                  </div>
                  <div style={{ padding: 12, border: '1px solid var(--ink)', background: 'var(--paper-hi)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid var(--ink)', background: 'var(--ink)' }}/>
                      <span style={{ fontSize: 12, fontWeight: 600 }}>예약 발행</span>
                    </div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', marginTop: 6, letterSpacing: '0.04em' }}>
                      2026-05-30 09:00 KST
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <FieldLabel>만료</FieldLabel>
                <div className="input" style={{ fontSize: 13, color: 'var(--ink-2)' }}>발행 후 7일 (2026-06-06 09:00 자동 종료)</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
              <button className="btn ghost">DRAFT 저장</button>
              <button className="btn ghost">미리보기</button>
              <button className="btn primary">예약 발행 →</button>
            </div>
          </OpsSection>
        </div>

        {/* Right: preview + active list */}
        <div>
          <OpsSection title="로비 배너 미리보기" hint="다크 모드 토글 →">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper-2)', padding: 14 }}>
              <div style={{ background: 'var(--paper-hi)', border: '1px solid var(--ink)', padding: '12px 14px',
                display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="mono" style={{ fontSize: 9, color: 'var(--accent)', letterSpacing: '0.16em', fontWeight: 600 }}>NEW</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>매칭 알고리즘 v2 적용 안내</span>
                <span style={{ marginLeft: 'auto', color: 'var(--ink-3)', fontSize: 14 }}>↗</span>
                <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>×</span>
              </div>
              <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em', marginTop: 8, textAlign: 'center' }}>
                ↑ 로비 상단 · 클릭하면 본문 노출
              </div>
            </div>
          </OpsSection>

          <OpsSection title="현재 활성 공지">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
              {[
                { t: '14세 미만 보호 정책 강화', when: '2026-05-20 발행 · D+6', kind: 'live' },
                { t: '신고 평균 처리 시간 6h 달성', when: '2026-05-18 · 만료 D-1', kind: 'ending' },
                { t: '여름 이벤트 · 5스택 챌린지', when: '2026-05-15 · D+11', kind: 'live' },
                { t: '매칭 알고리즘 v2 적용 안내', when: '예약 · 2026-05-30 09:00', kind: 'scheduled' },
              ].map((a, i) => (
                <div key={i} style={{
                  padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
                  borderBottom: i < 3 ? '1px solid var(--line-3)' : 'none',
                }}>
                  <OpsPill kind={a.kind === 'live' ? 'resolved' : a.kind === 'ending' ? 'pending' : 'review'}>
                    {a.kind === 'live' ? 'LIVE' : a.kind === 'ending' ? '종료 임박' : '예약'}
                  </OpsPill>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.t}</div>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>{a.when}</div>
                  </div>
                  <button className="btn ghost" style={{ fontSize: 10, padding: '3px 8px' }}>편집</button>
                </div>
              ))}
            </div>
          </OpsSection>
        </div>
      </div>
    </OpsShell>
  );
}

function FieldLabel({ children }) {
  return (
    <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 6 }}>
      {children}
    </div>
  );
}

// local Hint (avoids dep on gns-modals.jsx)
function Hint({ children, right }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 10, color: 'var(--ink-3)' }}>
      <span>{children}</span>{right && <span className="mono">{right}</span>}
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// MAINTENANCE
// ═══════════════════════════════════════════════════════════════

function OpsMaintenanceScreen() {
  return (
    <OpsShell active="maintenance" urgent={{ maint: 1 }}>
      <OpsPageHeader
        ix="04 // MAINTENANCE"
        title="점검 예약"
        sub="다음 점검 · 2026-06-01 03:00–06:00 (3시간)"
        actions={<>
          <button className="btn ghost">긴급 점검</button>
          <button className="btn primary">＋ 점검 예약</button>
        </>}
      />

      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>

        {/* Scheduler form */}
        <div>
          <OpsSection title="다음 점검 · 편집 중" hint="DRAFT">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', padding: 20,
              display: 'flex', flexDirection: 'column', gap: 16 }}>

              <div>
                <FieldLabel>점검 창 (KST)</FieldLabel>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <div>
                    <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.1em', marginBottom: 4 }}>시작</div>
                    <div className="input" style={{ fontFamily: 'JetBrains Mono, monospace' }}>2026-06-01 03:00</div>
                  </div>
                  <div>
                    <div className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.1em', marginBottom: 4 }}>종료</div>
                    <div className="input" style={{ fontFamily: 'JetBrains Mono, monospace' }}>2026-06-01 06:00</div>
                  </div>
                </div>
                <Hint>현재 시점에서 5일 11시간 후 시작 · 03:00 KST는 활성 유저 4% 미만 (최적)</Hint>
              </div>

              <div>
                <FieldLabel>영향 받는 서비스</FieldLabel>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  {[
                    { l: '매칭 API',    on: true,  h: '전체 중단' },
                    { l: 'OAuth',      on: false, h: '정상' },
                    { l: '채팅',       on: true,  h: '읽기만' },
                    { l: '신고 시스템', on: false, h: '정상' },
                    { l: '알림',       on: true,  h: '지연' },
                    { l: '관리자 콘솔', on: false, h: '정상' },
                  ].map(s => (
                    <div key={s.l} style={{
                      padding: 8, border: `1px solid ${s.on ? 'var(--warn)' : 'var(--line-2)'}`,
                      background: s.on ? 'color-mix(in srgb, var(--warn) 5%, var(--paper-hi))' : 'var(--paper-hi)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                        <CB on={s.on} />
                        <span style={{ fontSize: 11, fontWeight: 600 }}>{s.l}</span>
                      </div>
                      <div className="mono" style={{ fontSize: 9, color: s.on ? 'var(--warn)' : 'var(--ink-3)', letterSpacing: '0.06em' }}>{s.h}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <FieldLabel>사용자 안내문</FieldLabel>
                <div className="input" style={{ minHeight: 80, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  6월 1일 새벽 3시부터 6시까지 매칭 알고리즘 v2 적용을 위해 GNS가 잠시 멈춥니다. 점검 중에는 새 방을 만들 수 없고, 모집 중인 방의 채팅은 읽기만 됩니다.
                </div>
              </div>

              <div>
                <FieldLabel>사전 예고</FieldLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[
                    { l: '시작 72시간 전 · 공지 발행',  on: true },
                    { l: '시작 24시간 전 · 푸시 알림',  on: true },
                    { l: '시작 1시간 전 · 로비 배너',   on: true },
                    { l: '시작 10분 전 · 활성 방 토스트', on: true },
                  ].map(p => (
                    <div key={p.l} style={{ padding: '6px 8px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11 }}>
                      <CB on={p.on} />
                      <span>{p.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 12, justifyContent: 'flex-end' }}>
              <button className="btn ghost">취소</button>
              <button className="btn primary">예약 확정</button>
            </div>
          </OpsSection>
        </div>

        {/* Right: history + status */}
        <div>
          <OpsSection title="현재 상태">
            <div style={{ border: '1px solid var(--success)', background: 'color-mix(in srgb, var(--success) 6%, var(--paper))',
              padding: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--success)' }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>모든 서비스 정상</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>
                  마지막 인시던트 · 2026-05-12 02:14–02:42 (28분, Resolved)
                </div>
              </div>
              <button className="btn ghost" style={{ fontSize: 11 }}>상태 페이지 →</button>
            </div>
          </OpsSection>

          <OpsSection title="지난 점검 이력">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
              {[
                { d: '2026-04-15 03:00–05:30', t: '채팅 인프라 마이그레이션', dur: '2h 30m', kind: 'success' },
                { d: '2026-03-20 02:00–04:12', t: '비공개방 코드 시스템 도입', dur: '2h 12m', kind: 'success' },
                { d: '2026-02-08 04:00–04:45', t: '긴급 · 인증 토큰 회전',     dur: '0h 45m', kind: 'warn' },
                { d: '2026-01-15 03:00–06:00', t: '데이터베이스 분리',         dur: '3h 00m', kind: 'success' },
              ].map((m, i) => (
                <div key={i} style={{ padding: '12px 14px',
                  borderBottom: i < 3 ? '1px solid var(--line-3)' : 'none' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <OpsPill kind={m.kind === 'success' ? 'resolved' : 'pending'}>{m.kind === 'success' ? 'COMPLETED' : 'OVERRAN'}</OpsPill>
                    <span style={{ fontSize: 12, fontWeight: 500 }}>{m.t}</span>
                    <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{m.dur}</span>
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4, letterSpacing: '0.04em' }}>{m.d} KST</div>
                </div>
              ))}
            </div>
          </OpsSection>
        </div>
      </div>
    </OpsShell>
  );
}


// ═══════════════════════════════════════════════════════════════
// AUDIT LOG
// ═══════════════════════════════════════════════════════════════

function OpsAuditLogScreen() {
  return (
    <OpsShell active="audit">
      <OpsPageHeader
        ix="05 // AUDIT LOG"
        title="감사 로그"
        sub="모든 운영자 행동이 영구 보존됩니다. 보존 기간 5년."
        actions={<>
          <button className="btn ghost">⬇ CSV 내보내기</button>
          <button className="btn ghost">⚙ 필터</button>
        </>}
      />

      <div style={{ padding: 24 }}>

        {/* Filter chips */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          {[
            { l: '오늘 (2026-05-26)', a: true },
            { l: '모든 운영자', a: false },
            { l: '액션: 제재', a: true },
            { l: '액션: 공지', a: false },
          ].map((c, i) => (
            <span key={i} className="chip" style={{
              background: c.a ? 'var(--ink)' : 'var(--paper-hi)',
              color: c.a ? 'var(--paper)' : 'var(--ink)',
              borderColor: c.a ? 'var(--ink)' : 'var(--line-2)',
            }}>{c.l} {c.a && <span style={{ marginLeft: 4, opacity: 0.6 }}>×</span>}</span>
          ))}
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
            41건 표시 · 누적 12,481건
          </span>
        </div>

        <OpsTable
          cols={[
            { key: 'when',   label: '시각',    w: '160px', mono: true },
            { key: 'op',     label: '운영자',  w: '140px' },
            { key: 'action', label: '액션',    w: '180px' },
            { key: 'target', label: '대상',    w: '180px' },
            { key: 'notes',  label: '메모',    w: '1fr' },
            { key: 'ip',     label: 'IP',     w: '140px', mono: true },
          ]}
          rows={[
            { when: '2026-05-26 14:24:08', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="김" size={16}/>김운영 · L2</span>, action: <OpsPill kind="banned">영구 정지</OpsPill>, target: 'u_2841 · 히든', notes: 'R-4421 · 미성년자 그루밍 · 사법 신고 동시 진행', ip: '10.0.4.21' },
            { when: '2026-05-26 13:51:22', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="이" size={16}/>이오퍼 · L1</span>, action: <OpsPill kind="suspended">7일 정지</OpsPill>, target: 'u_1944 · 레오디아', notes: 'R-4413 · 운영정책 §4.2', ip: '10.0.4.18' },
            { when: '2026-05-26 13:14:55', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="김" size={16}/>김운영 · L2</span>, action: <OpsPill kind="review">공지 발행</OpsPill>, target: 'A-0091 · 매칭 v2 안내', notes: '로비 배너 · 7일', ip: '10.0.4.21' },
            { when: '2026-05-26 12:42:11', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="박" size={16}/>박운영 · L2</span>, action: <OpsPill kind="rejected">신고 반려</OpsPill>, target: 'R-4413 · 감자튀김', notes: '근거 불충분 · 신고자에게 안내', ip: '10.0.4.32' },
            { when: '2026-05-26 11:08:38', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="김" size={16}/>김운영 · L2</span>, action: <OpsPill kind="medium">경고</OpsPill>, target: 'u_3811 · 미아', notes: 'R-4412 · 욕설', ip: '10.0.4.21' },
            { when: '2026-05-26 10:24:14', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="시" size={16}/>시스템 (auto)</span>, action: <OpsPill kind="review">점검 알림 발송</OpsPill>, target: '활성 1,283명', notes: '06-01 점검 24h 전 알림', ip: '—' },
            { when: '2026-05-26 09:58:01', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="박" size={16}/>박운영 · L2</span>, action: <OpsPill kind="resolved">유저 정보 열람</OpsPill>, target: 'u_2841 · 히든 이메일', notes: 'R-4421 조사 · 정당한 목적', ip: '10.0.4.32' },
            { when: '2026-05-26 09:14:33', op: <span style={{display:'flex',alignItems:'center',gap:6}}><OpsAvatar name="김" size={16}/>김운영 · L2</span>, action: <OpsPill kind="low">로그인</OpsPill>, target: 'ops.kim', notes: '2FA · TOTP 성공', ip: '10.0.4.21' },
          ]}
        />

        <div style={{ marginTop: 16, padding: 12, background: 'var(--paper-2)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: 'var(--ink-3)', fontSize: 14 }}>🔒</span>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', letterSpacing: '0.04em', lineHeight: 1.6 }}>
            감사 로그는 운영자도 수정/삭제할 수 없어요. PII 열람은 정당한 목적이 기록되며, 분기마다 외부 감사 대상입니다.
          </span>
        </div>
      </div>
    </OpsShell>
  );
}


// ═══════════════════════════════════════════════════════════════
// SANCTION APPLY DIALOG (inline for canvas)
// ═══════════════════════════════════════════════════════════════

function OpsSanctionDialog() {
  return (
    <div className="surface notch" style={{
      width: 640, background: 'var(--paper)', border: '1px solid var(--line)',
      boxShadow: 'var(--shadow-modal, 0 24px 64px rgba(0,0,0,.18))',
    }}>
      {/* Header */}
      <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid var(--line-2)' }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--danger)', letterSpacing: '0.16em' }}>
          ⚠ APPLY SANCTION · STEP 3 / 3
        </div>
        <h2 className="display" style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
          이대로 적용하시겠어요?
        </h2>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>
          적용하면 즉시 안내문이 발송되고, 감사 로그에 영구 기록됩니다.
        </div>
      </div>

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>

        {/* Summary card */}
        <div style={{ border: '1px solid var(--danger)', background: 'color-mix(in srgb, var(--danger) 5%, var(--paper-hi))',
          padding: 16, display: 'grid', gridTemplateColumns: '60px 1fr 140px', gap: 14, alignItems: 'center' }}>
          <OpsAvatar name="히든" size={60} danger />
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>히든</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-2)', letterSpacing: '0.04em' }}>
              UID u_2841 · 가입 2026-03-08<br/>
              이전 제재 1건 (7일 정지)
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <OpsPill kind="banned">영구 정지</OpsPill>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 4, letterSpacing: '0.04em' }}>+ 사법 신고</div>
          </div>
        </div>

        {/* What happens */}
        <div>
          <FieldLabel>적용 즉시</FieldLabel>
          <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
            {[
              '계정이 로그아웃되고 로그인이 차단됩니다',
              '참여 중인 모든 방에서 즉시 퇴장됩니다',
              '같은 이메일·전화번호로의 재가입이 차단됩니다',
              '이의신청 채널 정보가 안내문에 포함됩니다',
            ].map((x, i) => (
              <div key={i} style={{ padding: '8px 12px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8,
                borderBottom: i < 3 ? '1px solid var(--line-3)' : 'none' }}>
                <span style={{ color: 'var(--danger)', fontSize: 11 }}>→</span>
                <span>{x}</span>
              </div>
            ))}
          </div>
        </div>

        {/* User message preview */}
        <div>
          <FieldLabel>사용자에게 보일 안내문 (미리보기)</FieldLabel>
          <div style={{ border: '1px solid var(--ink)', background: 'var(--ink)', color: 'var(--paper)', padding: 14 }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--danger)', letterSpacing: '0.16em', marginBottom: 6 }}>ACCOUNT // SUSPENDED</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>이 계정은 영구 정지됐어요</div>
            <div style={{ fontSize: 11, color: 'rgba(250,250,250,0.7)', lineHeight: 1.5 }}>
              미성년자 대상 부적절 접근으로 영구 정지됐어요. 운영정책 §4에 따라 사법 당국에도 신고가 접수됩니다.
            </div>
          </div>
        </div>

        {/* Op note */}
        <div style={{ padding: 12, background: 'var(--paper-2)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <span style={{ color: 'var(--ink-3)', fontSize: 14, lineHeight: 1.2 }}>📝</span>
          <div style={{ flex: 1 }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 4 }}>내부 메모 (대상에게는 보이지 않음)</div>
            <div style={{ fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              그루밍 패턴 명확. 디스코드 ID 노출 시도 있어 동시에 노출 막는 자동 필터 룰 추가 검토 필요.
            </div>
          </div>
        </div>

        {/* Confirmation */}
        <div style={{ padding: 12, border: '1px solid var(--danger)',
          background: 'color-mix(in srgb, var(--danger) 5%, var(--paper-hi))',
          display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <CB on danger />
          <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            <b style={{ color: 'var(--ink)' }}>L2 권한으로</b> 영구 정지를 적용하며, 이 결정이 운영정책 §4에 부합함을 확인합니다.
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', lineHeight: 1.5 }}>
          AUDIT-LOG에 영구 기록됨<br/>되돌리려면 L3 이상 권한 필요
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn ghost">← Step 2</button>
          <button className="btn danger">적용 + 안내 전송</button>
        </div>
      </div>
    </div>
  );
}


Object.assign(window, {
  OpsAnnouncementsScreen, OpsMaintenanceScreen, OpsAuditLogScreen,
  OpsSanctionDialog, FieldLabel,
});
