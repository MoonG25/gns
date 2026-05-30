// GNS — P0 Modals / Dialogs
// Inline (no fixed overlay) variants for the design canvas.
// Companion to gns-extra-screens.jsx ConfirmDialog & gns-modals.jsx CreateRoomModal.

// ═══════════════════════════════════════════════════════════════
// A. ACCOUNT FLOW MODALS
// ═══════════════════════════════════════════════════════════════

// ─── 로그아웃 확인 ──────────────────────────────────────────────
function LogoutConfirmDialog({ onLogout, onCancel }) {
  return <ConfirmDialog
    onPrimary={onLogout}
    onSecondary={onCancel}
    title="로그아웃 하시겠어요?"
    sub="다시 들어오려면 소셜 로그인을 한 번 더 진행해야 해요."
    body={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, background: '#5865F2', color: 'var(--paper)', display: 'grid', placeItems: 'center', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>D</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>leo · 미아 · 호두</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>DISCORD · 마지막 로그인 13:42</div>
          </div>
        </div>
        <div style={{ padding: 12, border: '1px solid var(--warn)',
          background: 'color-mix(in srgb, var(--warn) 8%, var(--paper-hi))',
          display: 'flex', gap: 10 }}>
          <span style={{ color: 'var(--warn)', fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>⚠</span>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            지금 <b style={{ color: 'var(--ink)' }}>방 1개</b>에 들어가 있고, <b style={{ color: 'var(--ink)' }}>1개의 방장</b>이에요.<br/>
            로그아웃하면 방장 방은 즉시 폐쇄되고 멤버 3명은 로비로 이동해요.
          </div>
        </div>
      </div>
    }
    primary="로그아웃"
    danger
    secondary="머무르기"
    footnote="작성 중이던 방은 임시 저장됩니다"
  />;
}

// ─── 회원 탈퇴 (정보 안내 단계) ──────────────────────────────────
function DeleteAccountDialog({ onNext, onBack }) {
  const willDelete = [
    '닉네임, 프로필, 자기소개',
    '연동된 게임 ID (Steam · Riot 등)',
    '신고/차단 목록',
    '받은 알림 내역',
  ];
  const willKeep = [
    { t: '접속 로그 · IP', d: '통신비밀보호법 · 3개월' },
    { t: '신고된 메시지 사본', d: '운영정책 §4 · 90일' },
    { t: '제재 기록', d: '재가입 방지 · 1년' },
  ];
  return (
    <div className="surface notch" style={{
      width: 560, background: 'var(--paper)', border: '1px solid var(--line)',
      boxShadow: 'var(--shadow-modal, 0 24px 64px rgba(0,0,0,.18))',
    }}>
      <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid var(--line-2)',
        display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--danger)', letterSpacing: '0.16em' }}>⚠ DELETE ACCOUNT · STEP 2 / 3</div>
          <h2 className="display" style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>지워질 정보를 확인해주세요</h2>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>탈퇴 후 30일이 지나면 복구할 수 없어요.</div>
        </div>
        {/* Step pips */}
        <div style={{ display: 'flex', gap: 4, paddingTop: 2 }}>
          {[1, 2, 3].map(n => (
            <div key={n} style={{
              width: 18, height: 6,
              background: n <= 2 ? 'var(--ink)' : 'var(--line-2)',
            }}/>
          ))}
        </div>
      </div>

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Delete */}
        <div>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--danger)', letterSpacing: '0.14em', marginBottom: 8 }}>즉시 삭제</div>
          <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
            {willDelete.map((x, i) => (
              <div key={i} style={{ padding: '10px 14px', fontSize: 12, color: 'var(--ink)',
                borderBottom: i < willDelete.length - 1 ? '1px solid var(--line-3)' : 'none',
                display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--danger)', fontFamily: 'JetBrains Mono, monospace' }}>✕</span>
                {x}
              </div>
            ))}
          </div>
        </div>

        {/* Keep */}
        <div>
          <div className="caps mono" style={{ fontSize: 10, color: 'var(--warn)', letterSpacing: '0.14em', marginBottom: 8 }}>법적·운영상 보관</div>
          <div style={{ border: '1px solid var(--line-2)', background: 'var(--paper-hi)' }}>
            {willKeep.map((x, i) => (
              <div key={i} style={{ padding: '10px 14px', fontSize: 12,
                borderBottom: i < willKeep.length - 1 ? '1px solid var(--line-3)' : 'none',
                display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--warn)', fontFamily: 'JetBrains Mono, monospace' }}>⏳</span>
                <span style={{ flex: 1, color: 'var(--ink)' }}>{x.t}</span>
                <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>{x.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Confirmation checkbox */}
        <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'flex-start', gap: 10,
          background: 'color-mix(in srgb, var(--danger) 5%, var(--paper-hi))', borderColor: 'var(--danger)', border: '1px solid var(--danger)' }}>
          <CheckBox on={true} danger />
          <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            위 내용을 모두 확인했고, 탈퇴 후 30일이 지나면 복구할 수 없다는 점에 동의합니다.
          </div>
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em' }}>다음 단계: 닉네임 입력으로 본인 확인</div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn ghost" onClick={onBack}>← 이전</button>
          <button className="btn danger" onClick={onNext}>다음 →</button>
        </div>
      </div>
    </div>
  );
}

// ─── 세션 만료 ─────────────────────────────────────────────────
function SessionExpiredDialog({ onRelogin, onLobby }) {
  return <ConfirmDialog
    onPrimary={onRelogin}
    onSecondary={onLobby}
    title="세션이 만료됐어요"
    sub="오랫동안 활동이 없어서 자동으로 로그아웃됐어요."
    body={
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="surface-hi" style={{ padding: 12, display: 'flex', alignItems: 'center', gap: 10,
          background: 'color-mix(in srgb, var(--success) 5%, var(--paper-hi))', border: '1px solid var(--success)' }}>
          <span style={{ color: 'var(--success)', fontSize: 14, fontWeight: 700 }}>✓</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>작성하던 방 정보는 안전해요</div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>"발로 듀오 구해요..." · 5분간 보관됩니다</div>
          </div>
        </div>
        <div className="mono" style={{ padding: '8px 12px', background: 'var(--paper-2)', fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.04em', lineHeight: 1.6 }}>
          마지막 활동 · 13:24 (32분 전)<br/>
          다음 자동 로그아웃은 60분 무활동 후
        </div>
      </div>
    }
    primary="다시 로그인 →"
    secondary="로비로"
  />;
}


// ═══════════════════════════════════════════════════════════════
// D. ROOM MODALS
// ═══════════════════════════════════════════════════════════════

// ─── 방 정보 수정 (방장) ───────────────────────────────────────
function EditRoomModal({ onSave, onCancel }) {
  const sizes = [2, 3, 4, 5, 6, 8, 10, 16];
  return (
    <div className="surface notch" style={{ width: 620, background: 'var(--paper)', border: '1px solid var(--line)' }}>
      <ModalHeader ix="EDIT" title="방 정보 수정" sub="제목 · 인원 · 설명은 언제든 수정할 수 있어요. 게임과 공개 범위는 잠겨 있어요." onClose={onCancel} />

      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Game (locked) */}
        <div>
          <Label>게임 <span style={{ color: 'var(--ink-3)', fontWeight: 400, fontSize: 10 }}>· 잠김 🔒</span></Label>
          <div className="surface-hi" style={{ border: '1px solid var(--line-2)', padding: 10,
            display: 'flex', alignItems: 'center', gap: 12, opacity: 0.6 }}>
            <GameCover game="VAL" w={40} h={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>VALORANT</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>STEAM · Riot Games</div>
            </div>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em' }}>변경 불가</span>
          </div>
        </div>

        {/* Title */}
        <div>
          <Label>방 제목</Label>
          <div className="input" style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ flex: 1 }}>발로 듀오 구해요 / 플레5 이상</span>
            <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>편집됨</span>
          </div>
          <Hint right="18/30">변경하면 멤버에게 알림이 가요</Hint>
        </div>

        {/* Capacity — current count locks lower bound */}
        <div>
          <Label required>인원 · 현재 3명 참여 중</Label>
          <div style={{ display: 'flex', gap: 4 }}>
            {sizes.map(n => (
              <div key={n} className="chip" style={{
                flex: 1, justifyContent: 'center', padding: '8px 0',
                background: n === 5 ? 'var(--ink)' : 'var(--paper-hi)',
                color: n === 5 ? 'var(--paper)' : (n < 3 ? 'var(--ink-4)' : 'var(--ink)'),
                borderColor: n === 5 ? 'var(--ink)' : 'var(--line-2)',
                opacity: n < 3 ? 0.4 : 1,
                position: 'relative',
              }}>
                {n}
                {n < 3 && <span style={{ position: 'absolute', top: -1, right: -1, fontSize: 8, color: 'var(--ink-4)' }}>🔒</span>}
              </div>
            ))}
          </div>
          <Hint>현재 인원(3명)보다 적게는 줄일 수 없어요. 먼저 멤버를 내보내거나 자리가 비기를 기다려 주세요.</Hint>
        </div>

        {/* Visibility (locked once created) */}
        <div>
          <Label>공개 범위 <span style={{ color: 'var(--ink-3)', fontWeight: 400, fontSize: 10 }}>· 잠김 🔒</span></Label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, opacity: 0.55 }}>
            <div className="surface" style={{ padding: 12, borderColor: 'var(--ink)', background: 'var(--paper-hi)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14 }}>🌐</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>공개방</span>
                <span className="mono" style={{ marginLeft: 'auto', fontSize: 9, color: 'var(--ink-3)' }}>현재</span>
              </div>
            </div>
            <div className="surface" style={{ padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14 }}>🔒</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>비공개방</span>
              </div>
            </div>
          </div>
          <Hint>이미 들어와 있는 멤버를 보호하기 위해 변경할 수 없어요. 비공개가 필요하면 방을 종료하고 다시 만드세요.</Hint>
        </div>

        {/* Description */}
        <div>
          <Label>설명</Label>
          <div className="input" style={{ minHeight: 70, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            플레티넘 이상만 / 음챗은 디스코드 / 한 판 끝나면 다시 정합니다
          </div>
          <Hint right="36/200">방 안에서만 보이는 안내문이에요</Hint>
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.06em', lineHeight: 1.5 }}>
          저장 즉시 멤버에게 알림이 전송됩니다
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn ghost" onClick={onCancel}>취소</button>
          <button className="btn primary" onClick={onSave}>저장하기</button>
        </div>
      </div>
    </div>
  );
}

// ─── 방 생성 한도 초과 ─────────────────────────────────────────
function RoomLimitDialog({ onManage, onClose }) {
  const myRooms = [
    { title: '발로 듀오 구해요 플5+', game: 'VAL', left: '23:05', members: '3/5' },
    { title: '롤 칼바람 같이 할 사람', game: 'LOL', left: '17:32', members: '2/5' },
    { title: '디아블로 균열 4인',     game: 'POE', left: '04:18', members: '4/4' },
  ];
  return (
    <div className="surface notch" style={{
      width: 520, background: 'var(--paper)', border: '1px solid var(--line)',
      boxShadow: 'var(--shadow-modal, 0 24px 64px rgba(0,0,0,.18))',
    }}>
      <div style={{ padding: '18px 24px 14px', borderBottom: '1px solid var(--line-2)' }}>
        <div className="caps mono" style={{ fontSize: 10, color: 'var(--warn)', letterSpacing: '0.16em' }}>⚠ ROOM // LIMIT REACHED</div>
        <h2 className="display" style={{ margin: '4px 0 0', fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>
          새로 만들 수 있는 방이 없어요
        </h2>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>한 사람이 동시에 호스팅할 수 있는 방은 최대 3개예요.</div>
      </div>

      <div style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Limit gauge */}
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6 }}>
            <span className="caps mono" style={{ fontSize: 10, color: 'var(--ink-3)', letterSpacing: '0.14em' }}>호스팅 중</span>
            <span className="display tnum" style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>
              <span style={{ color: 'var(--warn)' }}>3</span><span style={{ color: 'var(--ink-3)', fontSize: 16, fontWeight: 400 }}> / 3</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            {[1, 2, 3].map(n => (
              <div key={n} style={{ flex: 1, height: 6, background: 'var(--warn)' }}/>
            ))}
          </div>
        </div>

        {/* My active rooms */}
        <div style={{ border: '1px solid var(--line-2)' }}>
          {myRooms.map((r, i) => (
            <div key={i} style={{
              padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10,
              borderBottom: i < myRooms.length - 1 ? '1px solid var(--line-3)' : 'none',
              background: 'var(--paper-hi)',
            }}>
              <GameCover game={r.game} w={32} h={32} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>
                  {r.members} · 남은 시간 {r.left}
                </div>
              </div>
              <button className="btn ghost" style={{ fontSize: 11, padding: '4px 10px' }}>종료</button>
            </div>
          ))}
        </div>

        <div style={{ padding: 12, background: 'color-mix(in srgb, var(--accent) 4%, var(--paper-hi))',
          border: '1px solid var(--line-2)', fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          기존 방을 종료하거나, 모집이 끝난 방의 24시간 교신이 마무리되길 기다려 주세요. 어뷰즈 방지를 위한 정책입니다.
        </div>
      </div>

      <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line-2)', display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button className="btn ghost" onClick={onClose}>닫기</button>
        <button className="btn primary" onClick={onManage}>내 방 관리 →</button>
      </div>
    </div>
  );
}


// Export
Object.assign(window, {
  LogoutConfirmDialog, DeleteAccountDialog, SessionExpiredDialog,
  EditRoomModal, RoomLimitDialog,
});
