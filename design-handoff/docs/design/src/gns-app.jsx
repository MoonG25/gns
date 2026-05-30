// Main App composition for GNS prototype.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "accent": "red"
}/*EDITMODE-END*/;

// ─── Lightweight overlay wrapper for P0 dialogs (which render their own panel)
function Overlay({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} className="anim-in" style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'var(--overlay)', backdropFilter: 'blur(6px)',
      display: 'grid', placeItems: 'center', padding: 20,
    }}>
      <div onClick={(e) => e.stopPropagation()} className="anim-up" style={{ maxHeight: '92vh', overflow: 'auto' }}>
        {children}
      </div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  // Screens: landing | oauth-callback | consent | onboarding | lobby | room | profile | invite
  //         | login-failed | kicked | maintenance | suspended
  //         | policy-tos | policy-privacy | policy-community | policy-youth
  const [screen, setScreen] = React.useState('lobby');
  const [previousScreen, setPreviousScreen] = React.useState('lobby');
  const [profileTab, setProfileTab] = React.useState('profile');
  // Modals: create | notif | edit-room | logout | delete-account | session-expired | room-limit | null
  const [modal, setModal] = React.useState(null);
  const [otherUser, setOtherUser] = React.useState(null);
  const [currentRoom, setCurrentRoom] = React.useState(null);
  const [isHost, setIsHost] = React.useState(false);
  const [loginProvider, setLoginProvider] = React.useState('discord');
  const [pushToast, ToastView] = useToasts();
  const [filter, setFilter] = React.useState({ game: 'ALL', available: false, sort: 'new' });

  // Apply theme on mount + tweak change
  React.useEffect(() => {
    applyTheme(t.theme, t.accent);
  }, [t.theme, t.accent]);

  // Helper to navigate with history capture (for policy doc back nav)
  const goto = (next) => {
    setPreviousScreen(s => (s === next ? s : screen));
    setScreen(next);
  };

  // ─── Auth flow ───────────────────────────────────────────────
  const onLogin = (provider) => {
    if (provider === 'guest') { setScreen('lobby'); return; }
    setLoginProvider(provider);
    setScreen('oauth-callback');
  };
  const onOAuthDone = (provider) => {
    // Demo: 'google' simulates failure path; otherwise success → consent
    if (provider === 'google') {
      setScreen('login-failed');
    } else {
      setScreen('consent');
    }
  };
  const onConsentDone = () => setScreen('onboarding');
  const onOnboardingDone = () => setScreen('onb-push');
  const onPushDone = () => setScreen('onb-interest');
  const onInterestDone = () => {
    setScreen('lobby');
    pushToast('환영해요! GNS 시작 🎮');
  };

  // ─── Lobby / Room ────────────────────────────────────────────
  const enterRoom = (room) => {
    setCurrentRoom(room);
    setIsHost(false);
    setScreen('room');
    pushToast(`'${room.title}' 입장`);
  };
  const createRoom = (input) => {
    const newRoom = {
      id: 'rNEW', title: input.title, game: input.game,
      members: ['나'], max: input.max,
      recruitLeft: 60, lifeLeft: 24 * 60,
      vis: input.vis, desc: input.desc || '방 설명이 비어있어요.',
    };
    setCurrentRoom(newRoom); setIsHost(true); setModal(null); setScreen('room');
    pushToast('방 생성됨 · 모집 60:00 / 방 24h 시작');
  };
  const leaveRoom = () => { setScreen('lobby'); setCurrentRoom(null); setIsHost(false); pushToast('방을 나갔습니다'); };
  const closeRoom = () => { setIsHost(false); setScreen('room-recap'); };

  // ─── Logout / Sign-out ───────────────────────────────────────
  const doLogout = () => {
    setModal(null); setCurrentRoom(null); setIsHost(false);
    setScreen('landing');
    pushToast('로그아웃 되었습니다');
  };

  // ─── Policy doc navigation ───────────────────────────────────
  const openPolicy = (kind) => {
    const screenName = `policy-${kind}`;
    setPreviousScreen(screen);
    setScreen(screenName);
  };
  const closePolicy = () => setScreen(previousScreen || 'lobby');

  // ─── Determine if Shell (TopBar) shows ───────────────────────
  const shellScreens = ['lobby', 'room', 'profile'];
  const showShell = shellScreens.includes(screen);

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* ─── Pre-app screens ───────────────────────────────── */}
      {screen === 'landing'        && <Landing onLogin={onLogin} />}
      {screen === 'oauth-callback' && <OAuthCallbackScreen provider={loginProvider} auto onContinue={onOAuthDone} onCancel={() => setScreen('landing')} />}
      {screen === 'consent'        && <ConsentScreen onContinue={onConsentDone} onCancel={() => setScreen('landing')} onViewPolicy={openPolicy} identity={{
        provider: loginProvider.toUpperCase(),
        name: loginProvider === 'discord' ? 'leo_gns#4421' : loginProvider === 'steam' ? 'leo (Steam)' : 'leo.gns@gmail.com',
        email: 'leo.gns@example.com',
        initial: loginProvider === 'discord' ? 'D' : loginProvider === 'steam' ? 'S' : 'G',
        color: loginProvider === 'discord' ? '#5865F2' : loginProvider === 'steam' ? '#1b2838' : '#fafafa',
      }} />}
      {screen === 'onboarding'     && <Onboarding onFinish={onOnboardingDone} />}
      {screen === 'onb-push'       && <PushPermissionStep onAllow={onPushDone} onSkip={onPushDone} />}
      {screen === 'onb-interest'   && <InterestPickerStep onContinue={onInterestDone} onSkip={onInterestDone} />}
      {screen === 'invite'         && <InviteLanding onAccept={() => setScreen('landing')} onClose={() => setScreen('lobby')} />}

      {/* ─── P1 full-page screens ───────────────────────────── */}
      {screen === 'code-entry'     && <EnterByCodeScreen onSubmit={() => { setCurrentRoom(ROOMS[0]); setIsHost(false); setScreen('room'); pushToast('비공개방 입장'); }} onCancel={() => setScreen('lobby')} />}
      {screen === 'announcements'  && <AnnouncementsListScreen onOpen={() => setScreen('announcement-detail')} onClose={() => setScreen(previousScreen || 'profile')} />}
      {screen === 'announcement-detail' && <AnnouncementDetailScreen onClose={() => setScreen('announcements')} />}
      {screen === 'support'        && <SupportContactScreen onClose={() => setScreen(previousScreen || 'profile')} />}
      {screen === 'blocked-entry'  && <BlockedEntryScreen onLobby={() => setScreen('lobby')} />}
      {screen === 'rate-limit'     && <RateLimitScreen onLobby={() => setScreen('lobby')} />}
      {screen === 'reconnecting'   && <ReconnectingOverlay />}

      {/* ─── P2 full-page screens ───────────────────────────── */}
      {screen === 'coachmarks'     && <CoachmarksOverlay step={1} onNext={() => setScreen('coachmarks-2')} onSkip={() => setScreen('lobby')} />}
      {screen === 'coachmarks-2'   && <CoachmarksOverlay step={2} onNext={() => setScreen('coachmarks-3')} onSkip={() => setScreen('lobby')} />}
      {screen === 'coachmarks-3'   && <CoachmarksOverlay step={3} onDone={() => { setScreen('lobby'); pushToast('투어 완료!'); }} onSkip={() => setScreen('lobby')} />}
      {screen === 'search-results' && <SearchResultsLobby query="플5" />}
      {screen === 'search-empty'   && <SearchResultsLobby query="dota3" empty />}
      {screen === 'room-recap'     && <RoomRecapScreen onAgain={() => { setCurrentRoom(ROOMS[0]); setIsHost(true); setScreen('room'); pushToast('같은 멤버에게 초대장 발송'); }} onLobby={() => setScreen('lobby')} />}
      {screen === 'email-sent'     && <EmailVerifySentScreen onResend={() => pushToast('인증 메일 다시 발송')} onChangeEmail={() => setScreen('consent')} />}
      {screen === 'email-success'  && <EmailVerifySuccessScreen onContinue={() => setScreen('onboarding')} />}

      {/* ─── Auth / error full-page screens ─────────────────── */}
      {screen === 'login-failed' && <LoginFailedScreen onRetry={() => setScreen('oauth-callback')} onBack={() => setScreen('landing')} />}
      {screen === 'kicked'       && <KickedScreen onLobby={() => setScreen('lobby')} onReport={() => { setScreen('lobby'); pushToast('신고가 접수됐어요'); }} />}
      {screen === 'maintenance'  && <MaintenanceScreen onRefresh={() => { setScreen('lobby'); pushToast('서비스가 정상화됐어요!'); }} onStatus={() => pushToast('상태 페이지로 이동 (외부)', 'info')} onCommunity={() => pushToast('Discord로 이동 (외부)', 'info')} />}
      {screen === 'suspended'    && <SuspendedScreen onAppeal={() => pushToast('이의신청 양식 열림', 'info')} onLogout={() => setScreen('landing')} onPolicy={() => openPolicy('community')} />}

      {/* ─── Policy doc full-page screens ───────────────────── */}
      {screen === 'policy-tos'       && <ToSDocScreen onClose={closePolicy} />}
      {screen === 'policy-privacy'   && <PrivacyDocScreen onClose={closePolicy} />}
      {screen === 'policy-community' && <CommunityGuidelinesScreen onClose={closePolicy} />}
      {screen === 'policy-youth'     && <YouthPolicyScreen onClose={closePolicy} />}

      {/* ─── Main app shell (Lobby / Room / Profile) ────────── */}
      {showShell && (
        <>
          <TopBar
            screen={screen}
            setScreen={setScreen}
            onCodeSubmit={(code) => pushToast(`코드 '${code}' 확인 중...`)}
            onOpenNotif={() => setModal(modal === 'notif' ? null : 'notif')}
            onOpenProfile={() => setScreen('profile')}
            inRoom={currentRoom}
          />
          {screen === 'lobby' && (
            <Lobby
              rooms={ROOMS} filter={filter} setFilter={setFilter} layout="grid"
              onCreate={() => setModal('create')} onEnter={enterRoom}
            />
          )}
          {screen === 'room' && currentRoom && (
            <GameRoom
              key={`${currentRoom.id}-${currentRoom.recruitLeft}-${currentRoom.lifeLeft}`}
              room={currentRoom} isHost={isHost}
              onLeave={leaveRoom} onClose={closeRoom}
              onProfile={(name) => setOtherUser({ name, bio: '발로 플래티넘 / 듀오 환영' })}
              pushToast={pushToast}
            />
          )}
          {screen === 'profile' && (
            <ProfilePage
              tab={profileTab}
              setTab={setProfileTab}
              onOpenPolicy={openPolicy}
              onLogout={() => setModal('logout')}
              onDeleteAccount={() => setModal('delete-account')}
              onOpenAnnouncements={() => { setPreviousScreen('profile'); setScreen('announcements'); }}
              onOpenSupport={() => { setPreviousScreen('profile'); setScreen('support'); }}
            />
          )}
        </>
      )}

      {/* ─── Existing overlays ──────────────────────────────── */}
      <CreateRoomModal open={modal === 'create'} onClose={() => setModal(null)} onCreate={createRoom} pushToast={pushToast} />
      <NotifPopover open={modal === 'notif'} onClose={() => setModal(null)} />
      <OtherProfileModal user={otherUser} onClose={() => setOtherUser(null)} pushToast={pushToast} />

      {/* ─── New P0 modal overlays ──────────────────────────── */}
      <Overlay open={modal === 'edit-room'} onClose={() => setModal(null)}>
        <EditRoomModal onSave={() => { setModal(null); pushToast('방 정보가 수정됐어요'); }} onCancel={() => setModal(null)} />
      </Overlay>
      <Overlay open={modal === 'logout'} onClose={() => setModal(null)}>
        <LogoutConfirmDialog onLogout={doLogout} onCancel={() => setModal(null)} />
      </Overlay>
      <Overlay open={modal === 'delete-account'} onClose={() => setModal(null)}>
        <DeleteAccountDialog onNext={() => { setModal(null); pushToast('탈퇴 다음 단계 (닉네임 입력)', 'info'); }} onBack={() => setModal(null)} />
      </Overlay>
      <Overlay open={modal === 'session-expired'} onClose={() => setModal(null)}>
        <SessionExpiredDialog
          onRelogin={() => { setModal(null); setScreen('landing'); }}
          onLobby={() => { setModal(null); setScreen('lobby'); }}
        />
      </Overlay>
      <Overlay open={modal === 'room-limit'} onClose={() => setModal(null)}>
        <RoomLimitDialog
          onManage={() => { setModal(null); setScreen('profile'); setProfileTab('profile'); }}
          onClose={() => setModal(null)}
        />
      </Overlay>

      {/* ─── New P1 modal overlays ──────────────────────────── */}
      <Overlay open={modal === 'connect-accounts'} onClose={() => setModal(null)}>
        <ConnectAccountsDialog onClose={() => setModal(null)} onConnect={(p) => pushToast(`${p.toUpperCase()} 인증 창 열림`, 'info')} />
      </Overlay>
      <Overlay open={modal === 'disconnect-provider'} onClose={() => setModal(null)}>
        <DisconnectProviderDialog onCancel={() => setModal(null)} onConfirm={() => { setModal(null); pushToast('연결이 해제됐어요'); }} />
      </Overlay>
      <Overlay open={modal === 'disconnect-last'} onClose={() => setModal(null)}>
        <DisconnectProviderDialog
          provider={{ name: 'DISCORD', ico: 'D', color: '#5865F2', sub: 'leo#0042', alone: true }}
          onCancel={() => setModal(null)}
        />
      </Overlay>

      {ToastView}

      {/* ─── Tweaks panel ───────────────────────────────────── */}
      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakRadio label="모드"
          value={t.theme}
          options={[{ value: 'light', label: 'LIGHT' }, { value: 'dark', label: 'DARK' }]}
          onChange={(v) => setTweak('theme', v)} />
        <TweakColor label="포인트 컬러"
          value={ACCENTS[t.accent][t.theme === 'dark' ? 'd' : 'l']}
          options={[
            ACCENTS.green [t.theme === 'dark' ? 'd' : 'l'],
            ACCENTS.violet[t.theme === 'dark' ? 'd' : 'l'],
            ACCENTS.amber [t.theme === 'dark' ? 'd' : 'l'],
            ACCENTS.red   [t.theme === 'dark' ? 'd' : 'l'],
          ]}
          onChange={(v) => {
            const map = ['green', 'violet', 'amber', 'red'];
            const idx = [
              ACCENTS.green [t.theme === 'dark' ? 'd' : 'l'],
              ACCENTS.violet[t.theme === 'dark' ? 'd' : 'l'],
              ACCENTS.amber [t.theme === 'dark' ? 'd' : 'l'],
              ACCENTS.red   [t.theme === 'dark' ? 'd' : 'l'],
            ].indexOf(v);
            setTweak('accent', map[idx] || 'green');
          }} />

        <TweakSection label="Onboarding · 가입 흐름" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <TweakButton label="랜딩"          onClick={() => setScreen('landing')} />
          <TweakButton label="OAuth 콜백"    onClick={() => { setLoginProvider('discord'); setScreen('oauth-callback'); }} />
          <TweakButton label="약관 동의"     onClick={() => setScreen('consent')} />
          <TweakButton label="온보딩"        onClick={() => setScreen('onboarding')} />
          <TweakButton label="초대 진입"     onClick={() => setScreen('invite')} />
          <TweakButton label="로그인 실패"   onClick={() => setScreen('login-failed')} />
        </div>

        <TweakSection label="App · 메인 화면" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <TweakButton label="로비"          onClick={() => setScreen('lobby')} />
          <TweakButton label="방 만들기"     onClick={() => { setScreen('lobby'); setModal('create'); }} />
          <TweakButton label="게임방 · 멤버" onClick={() => { setCurrentRoom(ROOMS[0]); setIsHost(false); setScreen('room'); }} />
          <TweakButton label="게임방 · 방장" onClick={() => { setCurrentRoom(ROOMS[0]); setIsHost(true); setScreen('room'); }} />
          <TweakButton label="내 프로필"     onClick={() => { setScreen('profile'); setProfileTab('profile'); }} />
          <TweakButton label="계정 / 로그인" onClick={() => { setScreen('profile'); setProfileTab('account'); }} />
          <TweakButton label="알림 설정"     onClick={() => { setScreen('profile'); setProfileTab('notif'); }} />
          <TweakButton label="차단 관리"     onClick={() => { setScreen('profile'); setProfileTab('block'); }} />
          <TweakButton label="신고 내역"     onClick={() => { setScreen('profile'); setProfileTab('reports'); }} />
          <TweakButton label="약관 · 도움말" onClick={() => { setScreen('profile'); setProfileTab('help'); }} />
        </div>

        <TweakSection label="모달 · 다이얼로그" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <TweakButton label="알림 패널"     onClick={() => setModal('notif')} />
          <TweakButton label="방 정보 수정"  onClick={() => { setCurrentRoom(ROOMS[0]); setIsHost(true); setScreen('room'); setModal('edit-room'); }} />
          <TweakButton label="로그아웃"      onClick={() => setModal('logout')} />
          <TweakButton label="회원 탈퇴"     onClick={() => setModal('delete-account')} />
          <TweakButton label="세션 만료"     onClick={() => setModal('session-expired')} />
          <TweakButton label="방 한도 초과"  onClick={() => { setScreen('lobby'); setModal('room-limit'); }} />
        </div>

        <TweakSection label="운영 · 정책 / 시스템" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <TweakButton label="서비스 점검"   onClick={() => setScreen('maintenance')} />
          <TweakButton label="이용 정지"     onClick={() => setScreen('suspended')} />
          <TweakButton label="강퇴 당함"     onClick={() => setScreen('kicked')} />
          <TweakButton label="이용약관"      onClick={() => openPolicy('tos')} />
          <TweakButton label="개인정보 처리방침" onClick={() => openPolicy('privacy')} />
          <TweakButton label="운영정책"      onClick={() => openPolicy('community')} />
          <TweakButton label="청소년 보호"   onClick={() => openPolicy('youth')} />
          <TweakButton label="공지사항 목록" onClick={() => { setPreviousScreen(screen); setScreen('announcements'); }} />
          <TweakButton label="공지 상세"     onClick={() => setScreen('announcement-detail')} />
          <TweakButton label="고객 지원"     onClick={() => { setPreviousScreen(screen); setScreen('support'); }} />
        </div>

        <TweakSection label="P1 · 추가 화면" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <TweakButton label="코드 입장"      onClick={() => setScreen('code-entry')} />
          <TweakButton label="재연결 중"      onClick={() => setScreen('reconnecting')} />
          <TweakButton label="활동 내역"      onClick={() => { setScreen('profile'); setProfileTab('activity'); }} />
          <TweakButton label="차단 입장 시도" onClick={() => setScreen('blocked-entry')} />
          <TweakButton label="Rate Limit"    onClick={() => setScreen('rate-limit')} />
          <TweakButton label="알림 권한 단계" onClick={() => setScreen('onb-push')} />
          <TweakButton label="관심 게임 단계" onClick={() => setScreen('onb-interest')} />
          <TweakButton label="계정 연결 관리" onClick={() => setModal('connect-accounts')} />
          <TweakButton label="계정 해제"      onClick={() => setModal('disconnect-provider')} />
          <TweakButton label="해제 — 마지막"  onClick={() => setModal('disconnect-last')} />
        </div>

        <TweakSection label="P2 · 완성도 화면" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <TweakButton label="코치마크 시작"    onClick={() => setScreen('coachmarks')} />
          <TweakButton label="검색 결과"        onClick={() => setScreen('search-results')} />
          <TweakButton label="검색 0건"         onClick={() => setScreen('search-empty')} />
          <TweakButton label="방 종료 요약"     onClick={() => setScreen('room-recap')} />
          <TweakButton label="이메일 인증 발송" onClick={() => setScreen('email-sent')} />
          <TweakButton label="이메일 인증 완료" onClick={() => setScreen('email-success')} />
        </div>

        <TweakSection label="Demo · 시연 단축" />
        <TweakButton label="🪧 토스트 미리보기"
          onClick={() => pushToast('잘 들립니다!')} />
        <TweakButton label="🔄 모집 곧 마감—방 입장"
          onClick={() => { setCurrentRoom({ ...ROOMS[1], recruitLeft: 5, lifeLeft: 22*60+44 }); setScreen('room'); }} />
        <TweakButton label="⏰ 모집 이미 마감된 방"
          onClick={() => { setCurrentRoom({ ...ROOMS[3], recruitLeft: 0, lifeLeft: 18*60 }); setScreen('room'); }} />
        <TweakButton label="🆕 신규 사용자 전체 흐름"
          onClick={() => { setLoginProvider('discord'); setScreen('landing'); pushToast('Discord 버튼 눌러 흐름 진행', 'info'); }} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
