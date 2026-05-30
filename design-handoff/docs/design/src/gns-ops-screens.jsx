// GNS Ops Console — Main screens (Dashboard, Reports, Users, Sanctions).

// ═══════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════

function OpsDashboardScreen() {
  return (
    <OpsShell active="dashboard" urgent={{ reports: 12, maint: 1 }}>
      <OpsPageHeader
        ix="01 // DASHBOARD"
        title="안녕하세요, 김운영님"
        sub="오늘 GNS는 평소대로 돌아가고 있어요. 신고 큐는 평균보다 살짝 많습니다."
        actions={<>
          <button className="btn ghost">⬇ 일간 리포트</button>
          <button className="btn primary">＋ 공지 작성</button>
        </>}
      />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* ── KPI grid ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
          <OpsKpi label="ACTIVE ROOMS"    value="248"   delta="+6 vs 1h"  kind="up"   sparkline="0,16 8,14 16,12 24,15 32,10 40,8 48,11 56,7 64,6 72,9 80,4 88,5 96,3" />
          <OpsKpi label="ONLINE USERS"    value="1,283" delta="+182"      kind="up"   sparkline="0,18 8,16 16,18 24,14 32,12 40,11 48,9 56,10 64,6 72,5 80,4 88,3 96,2" />
          <OpsKpi label="SIGNUPS · TODAY" value="184"   delta="+12% w/w"  kind="up"   sparkline="0,18 12,16 24,17 36,15 48,12 60,10 72,8 84,5 96,4" />
          <OpsKpi label="REPORTS QUEUE"   value="12"    delta="평균 6.4시간" kind="warn" sparkline="0,12 12,10 24,11 36,8 48,7 60,9 72,6 84,4 96,2" />
          <OpsKpi label="SUSPENSIONS"     value="3"     delta="오늘"        kind="neutral" />
          <OpsKpi label="SERVICE HEALTH"  value="99.98%" delta="last 24h"   kind="up"   sparkline="0,2 96,2" />
        </div>

        {/* ── Two-col content ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>

          {/* Reports preview */}
          <div>
            <OpsSection
              title="신고 큐 · 처리 대기"
              hint="SLA 6시간 · 5건이 4시간 이상 대기 중"
              actions={<button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>전체 큐 →</button>}
            >
              <OpsTable
                cols={[
                  { key: 'id',       label: 'ID',       w: '70px',  mono: true },
                  { key: 'sev',      label: 'SEV',      w: '60px' },
                  { key: 'reason',   label: '사유',      w: '1fr' },
                  { key: 'target',   label: '신고 대상',  w: '120px' },
                  { key: 'age',      label: '대기',      w: '70px',  mono: true },
                  { key: 'sla',      label: 'SLA',      w: '80px' },
                ]}
                rows={[
                  { _highlight: true, id: 'R-4421', sev: <OpsPill kind="high">HIGH</OpsPill>, reason: '미성년자 대상 위험 발언', target: <span style={{ display:'flex',alignItems:'center',gap:6 }}><OpsAvatar name="히든" size={18} danger />히든</span>, age: '5h 12m', sla: <OpsPill kind="overdue">OVERDUE</OpsPill> },
                  { _highlight: true, id: 'R-4420', sev: <OpsPill kind="high">HIGH</OpsPill>, reason: '외부 거래 권유 (도배)', target: <span style={{ display:'flex',alignItems:'center',gap:6 }}><OpsAvatar name="OP_PRO" size={18} />OP_PRO</span>, age: '4h 38m', sla: <OpsPill kind="overdue">OVERDUE</OpsPill> },
                  { id: 'R-4419', sev: <OpsPill kind="medium">MED</OpsPill>, reason: '욕설/비매너 (3건 누적)', target: <span style={{ display:'flex',alignItems:'center',gap:6 }}><OpsAvatar name="감자튀김" size={18} />감자튀김</span>, age: '2h 04m', sla: <OpsPill kind="pending">3h 56m</OpsPill> },
                  { id: 'R-4418', sev: <OpsPill kind="medium">MED</OpsPill>, reason: '부적절 닉네임',         target: <span style={{ display:'flex',alignItems:'center',gap:6 }}><OpsAvatar name="X" size={18} />xxNew​bie</span>, age: '1h 22m', sla: <OpsPill kind="pending">4h 38m</OpsPill> },
                  { id: 'R-4417', sev: <OpsPill kind="low">LOW</OpsPill>, reason: '도배 / 광고',           target: <span style={{ display:'flex',alignItems:'center',gap:6 }}><OpsAvatar name="레오" size={18} />레오</span>, age: '0h 48m', sla: <OpsPill kind="pending">5h 12m</OpsPill> },
                ]}
              />
            </OpsSection>
          </div>

          {/* Activity stream */}
          <div>
            <OpsSection
              title="최근 운영 활동"
              actions={<button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>전체 로그 →</button>}
            >
              <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
                {[
                  { op: '김운영', icon: '✓', kind: 'success', t: 'R-4416 신고 — 경고 처리', sub: '대상: 미아 · 사유: 욕설', when: '12분 전' },
                  { op: '이오퍼', icon: '⊘', kind: 'danger',  t: '레오디아 7일 정지',      sub: '운영정책 §4.2 · 누적 3건', when: '34분 전' },
                  { op: '시스템', icon: '⚙', kind: 'neutral', t: '점검 알림 자동 발송',     sub: '대상: 활성 1,283명', when: '52분 전' },
                  { op: '김운영', icon: '📢', kind: 'neutral', t: '공지 발행: 매칭 v2 안내', sub: '로비 배너 · 48시간', when: '1시간 전' },
                  { op: '박운영', icon: '✓', kind: 'success', t: 'R-4413 신고 — 반려',      sub: '근거 불충분', when: '1시간 전' },
                  { op: '이오퍼', icon: '✓', kind: 'success', t: 'R-4412 신고 — 영구 정지',  sub: '미성년자 그루밍 · 사법 신고 동시 진행', when: '2시간 전' },
                ].map((a, i) => (
                  <div key={i} style={{
                    padding: '10px 14px', display: 'flex', alignItems: 'flex-start', gap: 10,
                    borderBottom: i < 5 ? '1px solid var(--line-3)' : 'none',
                  }}>
                    <div style={{
                      width: 22, height: 22, display: 'grid', placeItems: 'center',
                      background: a.kind === 'success' ? 'color-mix(in srgb, var(--success) 12%, transparent)' :
                                  a.kind === 'danger'  ? 'color-mix(in srgb, var(--danger) 12%, transparent)' :
                                  'var(--paper-2)',
                      color: a.kind === 'success' ? 'var(--success)' :
                             a.kind === 'danger'  ? 'var(--danger)' :
                             'var(--ink-3)',
                      fontSize: 11, fontFamily: 'JetBrains Mono, monospace', flexShrink: 0,
                    }}>{a.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink)' }}>{a.t}</div>
                      <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2, letterSpacing: '0.04em' }}>
                        {a.op} · {a.sub}
                      </div>
                    </div>
                    <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>{a.when}</span>
                  </div>
                ))}
              </div>
            </OpsSection>
          </div>
        </div>

        {/* ── Bottom row ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <OpsSection title="가입 추이 · 지난 7일" hint="누적 1,284 · 일평균 184 (+18% w/w)">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', padding: 20, height: 180,
              display: 'flex', alignItems: 'flex-end', gap: 8 }}>
              {[120, 145, 168, 152, 174, 198, 184].map((v, i) => (
                <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%' }}>
                  <div style={{ flex: 1, width: '100%', display: 'flex', alignItems: 'flex-end' }}>
                    <div style={{ width: '100%', height: `${v / 2}%`, background: i === 6 ? 'var(--accent)' : 'var(--ink-3)' }}/>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                    <span className="mono tnum" style={{ fontSize: 10, fontWeight: 600 }}>{v}</span>
                    <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
                      {['수','목','금','토','일','월','화'][i]}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </OpsSection>

          <OpsSection title="시스템 헬스">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
              {[
                { svc: 'Auth (OAuth)',         status: 'OK',    p99: '142 ms', err: '0.01%', kind: 'success' },
                { svc: 'Matching API',         status: 'OK',    p99: '218 ms', err: '0.04%', kind: 'success' },
                { svc: 'Chat (WebSocket)',     status: 'OK',    p99: '34 ms',  err: '0.00%', kind: 'success' },
                { svc: 'Reporting / Storage',  status: 'WARN',  p99: '612 ms', err: '0.21%', kind: 'warn' },
                { svc: 'Notifications (Push)', status: 'OK',    p99: '88 ms',  err: '0.02%', kind: 'success' },
              ].map((s, i) => (
                <div key={i} style={{
                  padding: '10px 14px', display: 'grid', gridTemplateColumns: '1fr 60px 80px 70px', gap: 8, alignItems: 'center',
                  borderBottom: i < 4 ? '1px solid var(--line-3)' : 'none',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{
                      width: 8, height: 8,
                      background: s.kind === 'success' ? 'var(--success)' : s.kind === 'warn' ? 'var(--warn)' : 'var(--danger)',
                    }}/>
                    <span style={{ fontSize: 12 }}>{s.svc}</span>
                  </div>
                  <OpsPill kind={s.kind === 'success' ? 'resolved' : s.kind === 'warn' ? 'pending' : 'suspended'}>{s.status}</OpsPill>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-2)', letterSpacing: '0.04em' }}>{s.p99}</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', textAlign: 'right' }}>{s.err}</span>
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
// REPORT QUEUE
// ═══════════════════════════════════════════════════════════════

function OpsReportQueueScreen() {
  const tabs = [
    { id: 'pending',  label: '대기', count: 12, on: true },
    { id: 'review',   label: '검토중', count: 4 },
    { id: 'resolved', label: '처리 완료', count: 384 },
    { id: 'rejected', label: '반려', count: 22 },
    { id: 'all',      label: '전체' },
  ];
  return (
    <OpsShell active="reports" urgent={{ reports: 12 }}>
      <OpsPageHeader
        ix="02 // REPORTS"
        title="신고 큐"
        sub="평균 처리 시간 6시간 12분 · 이번 주 SLA 준수율 94%"
        actions={<>
          <button className="btn ghost">⬇ 통계</button>
          <button className="btn ghost">⚙ 필터</button>
        </>}
      />

      {/* Tabs */}
      <div style={{ padding: '0 28px', borderBottom: '1px solid var(--line-2)', background: 'var(--paper)',
        display: 'flex', gap: 0 }}>
        {tabs.map(t => (
          <div key={t.id} style={{
            padding: '12px 18px', cursor: 'pointer',
            borderBottom: t.on ? '2px solid var(--accent)' : '2px solid transparent',
            display: 'flex', alignItems: 'center', gap: 8,
          }}>
            <span style={{ fontSize: 12, fontWeight: t.on ? 600 : 400, color: t.on ? 'var(--ink)' : 'var(--ink-2)' }}>{t.label}</span>
            {t.count != null && (
              <span className="mono" style={{
                fontSize: 9, padding: '1px 5px', letterSpacing: '0.06em',
                background: t.on ? 'var(--ink)' : 'var(--paper-2)',
                color: t.on ? 'var(--paper)' : 'var(--ink-3)',
              }}>{t.count}</span>
            )}
          </div>
        ))}
      </div>

      <div style={{ padding: 24 }}>
        {/* Filter / search bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px',
            border: '1px solid var(--line-2)', background: 'var(--paper-hi)', minWidth: 260 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" style={{ color: 'var(--ink-3)' }}>
              <circle cx="5" cy="5" r="3.5"/><path d="M7.5 7.5L11 11"/>
            </svg>
            <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>신고 ID · 유저 · 사유 검색</span>
          </div>
          {[
            { l: 'SEV: 전체', a: false },
            { l: 'SEV: HIGH', a: true },
            { l: '사유: 미성년자 위험', a: true },
            { l: '게임: 전체', a: false },
            { l: '담당자: 미배정', a: false },
          ].map((c, i) => (
            <span key={i} className="chip" style={{
              background: c.a ? 'var(--ink)' : 'var(--paper-hi)',
              color: c.a ? 'var(--paper)' : 'var(--ink)',
              borderColor: c.a ? 'var(--ink)' : 'var(--line-2)',
            }}>{c.l} {c.a && <span style={{ marginLeft: 4, opacity: 0.6 }}>×</span>}</span>
          ))}
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', marginLeft: 'auto' }}>
            12건 · 최신순
          </span>
        </div>

        {/* Bulk action bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
          border: '1px solid var(--ink)', background: 'var(--paper-hi)', marginBottom: 12 }}>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink)', letterSpacing: '0.08em', fontWeight: 600 }}>
            ☑ 3건 선택됨
          </span>
          <span style={{ width: 1, height: 18, background: 'var(--line-2)' }}/>
          <button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>나에게 배정</button>
          <button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>일괄 반려</button>
          <button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>병합</button>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>
            🔍 같은 사유 / 같은 대상은 병합을 추천합니다
          </span>
        </div>

        {/* Table */}
        <OpsTable
          cols={[
            { key: 'sel',      label: '',         w: '36px' },
            { key: 'id',       label: 'ID',       w: '80px', mono: true },
            { key: 'sev',      label: 'SEV',      w: '70px' },
            { key: 'reason',   label: '사유',      w: '1fr' },
            { key: 'target',   label: '대상',      w: '140px' },
            { key: 'reporter', label: '신고자',     w: '120px' },
            { key: 'age',      label: '대기',      w: '80px',  mono: true },
            { key: 'sla',      label: 'SLA',      w: '90px' },
            { key: 'assignee', label: '담당',      w: '90px' },
          ]}
          rows={[
            { _highlight: true, sel: <CB on />, id: 'R-4421', sev: <OpsPill kind="high">HIGH</OpsPill>, reason: '미성년자 대상 위험 발언 (DM 캡처 첨부 1건)', target: <UC name="히든" danger />, reporter: <UC name="익명-A" muted />, age: '5h 12m', sla: <OpsPill kind="overdue">OVERDUE</OpsPill>, assignee: '— 미배정' },
            { _highlight: true, sel: <CB on />, id: 'R-4420', sev: <OpsPill kind="high">HIGH</OpsPill>, reason: '외부 거래 권유 + 도배 (메시지 8건)',     target: <UC name="OP_PRO" />,    reporter: <UC name="익명-B" muted />, age: '4h 38m', sla: <OpsPill kind="overdue">OVERDUE</OpsPill>, assignee: '— 미배정' },
            { sel: <CB on />, id: 'R-4419', sev: <OpsPill kind="medium">MED</OpsPill>, reason: '욕설/비매너 (3건 누적, 같은 방)',                  target: <UC name="감자튀김" />,  reporter: <UC name="익명-C" muted />, age: '2h 04m', sla: <OpsPill kind="pending">3h 56m</OpsPill>, assignee: '— 미배정' },
            { sel: <CB />,    id: 'R-4418', sev: <OpsPill kind="medium">MED</OpsPill>, reason: '부적절 닉네임 신고',                              target: <UC name="xxNewbie" />, reporter: <UC name="익명-D" muted />, age: '1h 22m', sla: <OpsPill kind="pending">4h 38m</OpsPill>, assignee: '김운영' },
            { sel: <CB />,    id: 'R-4417', sev: <OpsPill kind="low">LOW</OpsPill>,    reason: '도배 / 광고',                                    target: <UC name="레오" />,     reporter: <UC name="익명-E" muted />, age: '0h 48m', sla: <OpsPill kind="pending">5h 12m</OpsPill>, assignee: '— 미배정' },
            { sel: <CB />,    id: 'R-4416', sev: <OpsPill kind="low">LOW</OpsPill>,    reason: '사기 시도 (대리·환전 권유 의심)',                 target: <UC name="GG_99" />,   reporter: <UC name="익명-F" muted />, age: '0h 22m', sla: <OpsPill kind="pending">5h 38m</OpsPill>, assignee: '박운영' },
          ]}
        />

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginTop: 16,
          fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>
          <span>1</span>
          <span style={{ padding: '2px 8px', background: 'var(--ink)', color: 'var(--paper)' }}>2</span>
          <span>3</span>
          <span>... 64</span>
        </div>
      </div>
    </OpsShell>
  );
}

// inline helpers
function CB({ on }) {
  return (
    <div style={{
      width: 14, height: 14, border: `1.5px solid ${on ? 'var(--ink)' : 'var(--ink-3)'}`,
      background: on ? 'var(--ink)' : 'transparent',
      display: 'grid', placeItems: 'center', color: 'var(--paper)', fontSize: 9, lineHeight: 1,
    }}>{on ? '✓' : ''}</div>
  );
}
function UC({ name, danger, muted }) {
  return (
    <span style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
      <OpsAvatar name={name} size={18} danger={danger} />
      <span style={{ fontSize: 12, color: muted ? 'var(--ink-3)' : 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: muted ? 'JetBrains Mono, monospace' : 'inherit' }}>
        {name}
      </span>
    </span>
  );
}


// ═══════════════════════════════════════════════════════════════
// REPORT DETAIL
// ═══════════════════════════════════════════════════════════════

function OpsReportDetailScreen() {
  return (
    <OpsShell active="reports" urgent={{ reports: 12 }}>
      {/* Breadcrumb / status strip */}
      <div style={{ padding: '14px 28px', borderBottom: '1px solid var(--line-2)', background: 'var(--paper-hi)',
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>REPORTS / R-4421</span>
        <OpsPill kind="high">HIGH</OpsPill>
        <OpsPill kind="overdue">OVERDUE</OpsPill>
        <span style={{ fontSize: 12, fontWeight: 600 }}>미성년자 대상 위험 발언</span>
        <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>
          접수 09:12 · 대기 5h 12m · 미배정
        </span>
        <button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>← 큐로</button>
      </div>

      {/* 3-col layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 320px', minHeight: 0, flex: 1 }}>

        {/* ── Left: report metadata ── */}
        <aside style={{ borderRight: '1px solid var(--line-2)', background: 'var(--paper)', padding: 20, overflow: 'auto' }}>
          <OpsSection title="신고 메타데이터" dense>
            <DataRow k="신고 ID" v="R-4421" mono />
            <DataRow k="접수 시각" v="2026-05-26 09:12:44 KST" mono />
            <DataRow k="소스" v="채팅 메시지 신고" />
            <DataRow k="방" v="발로 듀오 구해요" />
            <DataRow k="사유 카테고리" v={<span style={{ color: 'var(--danger)', fontWeight: 600 }}>미성년자 대상 위험</span>} />
            <DataRow k="자동 분류 신뢰도" v="91%" mono />
          </OpsSection>

          <OpsSection title="신고자 (운영진만 노출)" dense>
            <div style={{ padding: 10, background: 'var(--paper-2)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <OpsAvatar name="미아" size={28} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600 }}>미아</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>가입 2025-11 · 신뢰도 88</div>
              </div>
            </div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', marginTop: 8, lineHeight: 1.6 }}>
              · 이전 신고 4건 (모두 인정)<br/>
              · 허위 신고 비율 0%<br/>
              · 대상에게 익명 처리됩니다
            </div>
          </OpsSection>

          <OpsSection title="첨부" dense>
            {[
              { t: 'chat-snapshot.json', sz: '4.2 KB' },
              { t: 'screenshot-01.png',  sz: '128 KB' },
            ].map((f, i) => (
              <div key={i} style={{ padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8,
                border: '1px solid var(--line-3)', background: 'var(--paper-hi)', marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>📎</span>
                <span style={{ flex: 1, fontSize: 11 }}>{f.t}</span>
                <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{f.sz}</span>
              </div>
            ))}
          </OpsSection>
        </aside>

        {/* ── Center: evidence ── */}
        <div style={{ padding: 24, overflow: 'auto', background: 'var(--bg)' }}>
          <OpsSection title="증거 · 채팅 로그 스냅샷" hint="09:08–09:14 · 발로 듀오 구해요 방">
            <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
              {[
                { t: '09:08:21', u: '히든', text: '안녕 다들 ㅎㅇ', flag: false },
                { t: '09:08:44', u: '미아', text: '안녕하세요!',   flag: false },
                { t: '09:09:02', u: '히든', text: '미아 몇살이야 진짜로',   flag: false },
                { t: '09:09:18', u: '미아', text: '왜요? 그냥 게임만 해요', flag: false },
                { t: '09:09:55', u: '히든', text: '학생이지? 카톡으로 얘기하자 디스코드도 좋고 ㅋㅋ', flag: true, kind: 'grooming' },
                { t: '09:10:23', u: '히든', text: '둘이서 따로 만나서 게임할래?', flag: true, kind: 'grooming' },
                { t: '09:10:48', u: '미아', text: '아 좀 그만 물어보세요',         flag: false },
                { t: '09:11:12', u: '히든', text: '사진이라도 한장 보내봐 ㅋㅋ',    flag: true, kind: 'harassment' },
                { t: '09:12:02', u: '미아', text: '신고하겠습니다.',                flag: false, action: true },
              ].map((m, i) => (
                <div key={i} style={{
                  padding: '8px 14px', display: 'grid', gridTemplateColumns: '70px 90px 1fr', gap: 12, alignItems: 'flex-start',
                  borderBottom: i < 8 ? '1px solid var(--line-3)' : 'none',
                  background: m.flag ? 'color-mix(in srgb, var(--danger) 7%, var(--paper))' :
                              m.action ? 'color-mix(in srgb, var(--success) 5%, var(--paper))' : 'var(--paper)',
                }}>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{m.t}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <OpsAvatar name={m.u} size={16} danger={m.u === '히든' && m.flag} />
                    <span style={{ fontSize: 11, fontWeight: 600 }}>{m.u}</span>
                  </span>
                  <div style={{ fontSize: 12, color: 'var(--ink)', lineHeight: 1.5, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ flex: 1 }}>{m.text}</span>
                    {m.flag && <OpsPill kind="high">{m.kind === 'grooming' ? '그루밍 의심' : '괴롭힘'}</OpsPill>}
                    {m.action && <OpsPill kind="resolved">신고 접수</OpsPill>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', marginTop: 10, lineHeight: 1.6 }}>
              · 빨간 메시지 = 자동 분류 + 신고자가 지목한 메시지<br/>
              · 전체 채팅 로그는 90일간 보관됩니다 (운영정책 §4)
            </div>
          </OpsSection>

          <OpsSection title="대상 유저 행동 패턴 · 지난 30일">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
              <Tile k="참여한 방" v="48" />
              <Tile k="호스팅한 방" v="2" />
              <Tile k="받은 신고" v="3" warn />
              <Tile k="신뢰도 점수" v="22" danger />
            </div>
          </OpsSection>
        </div>

        {/* ── Right: decision panel ── */}
        <aside style={{ borderLeft: '1px solid var(--line-2)', background: 'var(--paper)', padding: 20,
          display: 'flex', flexDirection: 'column', gap: 16, overflow: 'auto' }}>
          <div>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>대상 유저</div>
            <div style={{ padding: 12, border: '1px solid var(--danger)', background: 'color-mix(in srgb, var(--danger) 5%, var(--paper-hi))',
              display: 'flex', alignItems: 'center', gap: 10 }}>
              <OpsAvatar name="히든" size={36} danger />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>히든</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>UID: u_2841 · 가입 2026-03</div>
              </div>
              <button className="btn ghost" style={{ fontSize: 10, padding: '3px 8px' }}>프로필 →</button>
            </div>
            <div style={{ marginTop: 10, padding: 10, background: 'var(--paper-2)' }}>
              <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em', marginBottom: 6 }}>이전 제재</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--ink-2)' }}>
                <OpsPill kind="suspended">7일</OpsPill>
                <span>욕설 · 2026-04-12</span>
              </div>
            </div>
          </div>

          <div>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>판단 · STEP 1 · 액션 선택</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {[
                { l: '반려',     d: '근거 부족',           on: false, kind: 'low' },
                { l: '경고',     d: '알림만',              on: false, kind: 'medium' },
                { l: '7일 정지', d: '로그인 차단',         on: false, kind: 'medium' },
                { l: '30일 정지', d: '계정 격리',          on: false, kind: 'high' },
                { l: '영구 정지', d: '재가입 차단',         on: true,  kind: 'high' },
                { l: '사법 신고', d: '+영구 · 법적 절차',   on: true,  kind: 'high' },
              ].map(a => (
                <div key={a.l} style={{
                  padding: 10, cursor: 'pointer', textAlign: 'left',
                  border: a.on ? '1px solid var(--danger)' : '1px solid var(--line-2)',
                  background: a.on ? 'color-mix(in srgb, var(--danger) 8%, var(--paper-hi))' : 'var(--paper-hi)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <CB on={a.on} />
                    <span style={{ fontSize: 11, fontWeight: 600 }}>{a.l}</span>
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>{a.d}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>STEP 2 · 사용자 안내문</div>
            <div className="input" style={{ minHeight: 60, fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              미성년자 대상 부적절 접근으로 영구 정지됐어요. 운영정책 §4에 따라 사법 당국에도 신고가 접수됩니다.
            </div>
          </div>

          <div>
            <div className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.16em', marginBottom: 8 }}>내부 메모</div>
            <div className="input" style={{ minHeight: 50, fontSize: 11, color: 'var(--ink-3)', lineHeight: 1.5 }}>
              그루밍 패턴 명확. 디스코드 ID 노출 시도 있어 동시에 노출 막는 자동 필터 룰 추가 검토 필요.
            </div>
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button className="btn danger" style={{ justifyContent: 'center' }}>판단 적용 + 안내 전송</button>
            <button className="btn ghost" style={{ justifyContent: 'center' }}>L3 에스컬레이션</button>
            <span className="mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.06em', textAlign: 'center', marginTop: 4 }}>
              감사 로그에 기록됩니다 · 되돌릴 수 없어요
            </span>
          </div>
        </aside>
      </div>
    </OpsShell>
  );
}

function DataRow({ k, v, mono }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 8, padding: '6px 0',
      borderBottom: '1px solid var(--line-3)', fontSize: 11 }}>
      <span className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>{k}</span>
      <span style={{ color: 'var(--ink)', fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit', fontSize: mono ? 10 : 11, letterSpacing: mono ? '0.02em' : 0 }}>{v}</span>
    </div>
  );
}
function Tile({ k, v, warn, danger }) {
  return (
    <div style={{ padding: 12, border: '1px solid var(--line-2)', background: 'var(--paper)' }}>
      <div className="caps mono" style={{ fontSize: 9, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>{k}</div>
      <div className="display tnum" style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: danger ? 'var(--danger)' : warn ? 'var(--warn)' : 'var(--ink)', letterSpacing: '-0.02em' }}>{v}</div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════════
// USER PROFILE (operator view)
// ═══════════════════════════════════════════════════════════════

function OpsUserProfileScreen() {
  return (
    <OpsShell active="users">
      <div style={{ padding: '14px 28px', borderBottom: '1px solid var(--line-2)', background: 'var(--paper-hi)',
        display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.1em' }}>USERS / u_2841</span>
        <button className="btn ghost" style={{ marginLeft: 'auto', fontSize: 11, padding: '4px 10px' }}>← 검색</button>
      </div>

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Identity card */}
        <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper)', padding: 20,
          display: 'grid', gridTemplateColumns: '80px 1fr 280px', gap: 24, alignItems: 'flex-start' }}>
          <OpsAvatar name="히든" size={80} danger />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <h2 className="display" style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: '-0.01em' }}>히든</h2>
              <OpsPill kind="suspended">제재 이력 1</OpsPill>
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.08em' }}>UID u_2841</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)', letterSpacing: '0.04em', display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span>가입 · 2026-03-08 (via Discord)</span>
              <span>마지막 접속 · 2026-05-26 09:14 KST · IP 211.xxx.xxx.41 (KR/Seoul)</span>
              <span>이메일 · hidden****@gmail.com <button style={{ marginLeft: 6, background: 'transparent', border: 'none', color: 'var(--accent)', fontFamily: 'inherit', fontSize: 10, cursor: 'pointer' }}>👁 노출</button></span>
              <span>Steam · 미연동 · Riot · hidden#KR1</span>
            </div>
          </div>
          {/* Risk panel */}
          <div style={{ border: '1px solid var(--danger)', padding: 14, background: 'color-mix(in srgb, var(--danger) 5%, var(--paper-hi))' }}>
            <div className="caps mono" style={{ fontSize: 9, color: 'var(--danger)', letterSpacing: '0.14em', marginBottom: 6 }}>RISK SCORE</div>
            <div className="display tnum" style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--danger)' }}>22 / 100</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-2)', letterSpacing: '0.04em', marginTop: 6, lineHeight: 1.6 }}>
              · 받은 신고 3건 (인정 1)<br/>
              · 그루밍 패턴 의심<br/>
              · 다중 IP 감지 (3개국)
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--line-2)' }}>
          {['개요', '활동', '제재 이력', '신고 받은', '신고 한', '세션 / 기기'].map((t, i) => (
            <div key={t} style={{
              padding: '10px 18px',
              borderBottom: i === 2 ? '2px solid var(--accent)' : '2px solid transparent',
              cursor: 'pointer', fontSize: 12, fontWeight: i === 2 ? 600 : 400,
              color: i === 2 ? 'var(--ink)' : 'var(--ink-2)',
            }}>{t}</div>
          ))}
          <button className="btn primary" style={{ marginLeft: 'auto', alignSelf: 'center', marginBottom: 4 }}>＋ 제재 적용</button>
        </div>

        {/* Sanctions timeline (active tab) */}
        <OpsSection title="제재 이력 · 시간순">
          <div style={{ position: 'relative', paddingLeft: 24 }}>
            <div style={{ position: 'absolute', left: 8, top: 8, bottom: 8, width: 1, background: 'var(--line-2)' }}/>
            {[
              { d: '2026-05-26 14:24', op: '김운영', a: '영구 정지', kind: 'banned', r: '미성년자 대상 그루밍 (R-4421) · 사법 신고 동시 진행', s: '진행 중' },
              { d: '2026-04-12 11:08', op: '박운영', a: '7일 정지',  kind: 'suspended', r: '욕설/비매너 (R-3201) · 누적 3건', s: '완료 · 2026-04-19' },
              { d: '2026-04-02 09:30', op: '시스템', a: '경고',     kind: 'medium', r: '도배 자동 감지 (M-883) · 같은 메시지 7회', s: '완료' },
              { d: '2026-03-08',       op: '시스템', a: '가입',     kind: 'low', r: 'Discord OAuth · 약관 동의 v1.0', s: '' },
            ].map((e, i) => (
              <div key={i} style={{ marginBottom: 16, position: 'relative' }}>
                <div style={{ position: 'absolute', left: -20, top: 4, width: 10, height: 10,
                  background: e.kind === 'banned' ? 'var(--ink)' : e.kind === 'suspended' ? 'var(--danger)' : e.kind === 'medium' ? 'var(--warn)' : 'var(--ink-3)' }}/>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <OpsPill kind={e.kind}>{e.a}</OpsPill>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{e.d}</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>· {e.op}</span>
                  {e.s && <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>{e.s}</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>{e.r}</div>
              </div>
            ))}
          </div>
        </OpsSection>
      </div>
    </OpsShell>
  );
}


Object.assign(window, {
  OpsDashboardScreen, OpsReportQueueScreen, OpsReportDetailScreen, OpsUserProfileScreen,
  CB, UC, DataRow, Tile,
});
