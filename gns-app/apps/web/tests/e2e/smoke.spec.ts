import { expect, test, type Page } from '@playwright/test';

async function seedActiveSession(page: Page): Promise<void> {
  await page.context().addCookies([
    {
      name: 'gns_session',
      url: 'http://127.0.0.1:3000',
      value: 'active',
    },
    {
      name: 'gns_session',
      url: 'http://localhost:3000',
      value: 'active',
    },
  ]);
}

async function expectNoHorizontalOverflow(
  page: Page,
  path: string,
): Promise<void> {
  const hasHorizontalOverflow = await page.evaluate(
    () => document.body.scrollWidth > document.documentElement.clientWidth + 1,
  );

  expect(hasHorizontalOverflow, `${path} should fit the viewport`).toBe(false);
}

test('unauthenticated protected routes redirect to landing', async ({
  page,
}) => {
  await page.goto('/lobby');

  await page.waitForURL('**/?redirectTo=%2Flobby');
  await expect(
    page.getByRole('heading', {
      name: '지금 이 게임, 같이 할 사람 찾고 있어요?',
    }),
  ).toBeVisible();
  await expect(
    page.getByText('계속하려면 로그인해 주세요: /lobby'),
  ).toBeVisible();
});

test('marketing landing loads with auth demo entry points', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', {
      name: '지금 이 게임, 같이 할 사람 찾고 있어요?',
    }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Discord signup demo' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Open UI showcase' }),
  ).toBeVisible();
});

test('existing user demo reaches the lobby shell', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Google returning demo' }).click();

  await expect(page.getByText('Returning user')).toBeVisible();
  await page.waitForURL('**/lobby', { timeout: 5000 });

  await expect(
    page.getByRole('heading', {
      name: 'Welcome back, QueueKeeper',
    }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'GNS' })).toBeVisible();
});

test('failed auth demo reaches the failure state without a session', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Failed sign-in demo' }).click();

  await expect(page.getByText('Provider failure')).toBeVisible();
  await page.waitForURL('**/auth/signin-failed', { timeout: 5000 });
  await expect(
    page.getByRole('heading', {
      name: '로그인할 수 없어요',
    }),
  ).toBeVisible();
});

test('authenticated sessions are redirected away from onboarding routes', async ({
  page,
}) => {
  await seedActiveSession(page);

  await page.goto('/onboarding?provider=discord');
  await page.waitForURL('**/lobby', { timeout: 5000 });
  await expect(
    page.getByRole('heading', {
      name: 'Welcome back, NovaHost',
    }),
  ).toBeVisible();
});

test('redirect target survives the new user flow', async ({ page }) => {
  await page.goto('/profile');
  await page.waitForURL('**/?redirectTo=%2Fprofile');

  await page.getByRole('link', { name: 'Discord signup demo' }).click();
  await page.waitForURL(
    '**/auth/consent?provider=discord&redirectTo=%2Fprofile',
    {
      timeout: 5000,
    },
  );

  await page.getByRole('switch', { name: /old enough to use gns/i }).click();
  await page.getByRole('switch', { name: /terms of service/i }).click();
  await page.getByRole('switch', { name: /privacy policy/i }).click();
  await page.getByRole('button', { name: 'Continue to onboarding' }).click();

  await page.waitForURL(
    '**/onboarding?provider=discord&redirectTo=%2Fprofile',
    {
      timeout: 5000,
    },
  );
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Enter lobby' }).click();

  await page.waitForURL('**/profile', { timeout: 5000 });
  await expect(page.getByRole('heading', { name: 'NovaHost' })).toBeVisible();
});

test('new user demo completes consent and onboarding before entering lobby', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Discord signup demo' }).click();

  await expect(page.getByText('New user')).toBeVisible();
  await page.waitForURL('**/auth/consent?provider=discord', { timeout: 5000 });

  await page.getByRole('switch', { name: /old enough to use gns/i }).click();
  await page.getByRole('switch', { name: /terms of service/i }).click();
  await page.getByRole('switch', { name: /privacy policy/i }).click();
  await page.getByRole('button', { name: 'Continue to onboarding' }).click();

  await page.waitForURL('**/onboarding?provider=discord', { timeout: 5000 });
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await page.getByRole('button', { name: 'Enter lobby' }).click();

  await page.waitForURL('**/lobby', { timeout: 5000 });
  await expect(
    page.getByRole('heading', {
      name: 'Welcome back, NovaHost',
    }),
  ).toBeVisible();
});

test('ui showcase supports responsive primitive checks', async ({
  page,
}, testInfo) => {
  await page.goto('/ui');

  await expect(
    page.getByRole('heading', {
      name: 'GNS primitives in one responsive surface',
    }),
  ).toBeVisible();
  await expect(page.getByText('Showcase route is ready')).toBeVisible();

  await page.getByRole('button', { name: /auto dialog \/ sheet/i }).click();

  if (testInfo.project.name === 'mobile') {
    await expect(page.getByLabel('Close sheet')).toBeVisible();
  } else {
    await expect(page.getByLabel('Close modal')).toBeVisible();
  }

  await page.keyboard.press('Escape');
  await expect(page.getByText('Join ranked squad')).not.toBeVisible();

  await page.getByRole('button', { name: /push feedback/i }).click();
  await expect(page.getByText('Viewport aware toast')).toBeVisible();
});

test('ui showcase covers drawers, action sheet, segmented control, and toast stacking', async ({
  page,
}) => {
  await page.goto('/ui');

  const segmentedAll = page.getByRole('tab', { name: 'All 18' });
  const segmentedMine = page.getByRole('tab', { name: 'Mine 5' });

  await expect(segmentedAll).toHaveAttribute('aria-selected', 'true');
  await segmentedMine.click();
  await expect(segmentedMine).toHaveAttribute('aria-selected', 'true');

  await page.getByRole('button', { name: /left drawer/i }).click();
  const navigationDrawer = page.getByRole('dialog', { name: 'Navigation' });
  await expect(navigationDrawer).toBeVisible();
  await expect(navigationDrawer.getByText('Friends')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(navigationDrawer).not.toBeVisible();

  await page.getByRole('button', { name: /right drawer/i }).click();
  const notificationsDrawer = page.getByRole('dialog', {
    name: 'Notifications',
  });
  await expect(notificationsDrawer).toBeVisible();
  await expect(
    notificationsDrawer.getByText('팀 초대가 도착했습니다.'),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(notificationsDrawer).not.toBeVisible();

  await page.getByRole('button', { name: /message actions/i }).click();
  const copyInvite = page.getByRole('menuitem', { name: 'Copy invite' });
  const focusChat = page.getByRole('menuitem', { name: 'Focus chat' });
  const reportRoom = page.getByRole('menuitem', { name: 'Report room' });

  await copyInvite.focus();
  await page.keyboard.press('ArrowDown');
  await expect(focusChat).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(reportRoom).toBeFocused();
  await reportRoom.click();
  await expect(page.getByText('Report started')).toBeVisible();

  const toastTrigger = page.getByRole('button', { name: /push feedback/i });
  await toastTrigger.click();
  await toastTrigger.click();
  await toastTrigger.click();
  await toastTrigger.click();

  await expect(page.getByText('Viewport aware toast')).toHaveCount(3);
});

test('authenticated demo supports the room creation to recap journey', async ({
  page,
}, testInfo) => {
  await seedActiveSession(page);
  await page.goto('/lobby');

  await page.getByRole('button', { name: /방 만들기/ }).click();
  const createDialog = page.getByRole('dialog');
  await expect(
    createDialog.getByRole('heading', { name: '새 방 만들기' }),
  ).toBeVisible();

  if (testInfo.project.name === 'mobile') {
    await expect(createDialog.getByText('STEP 1 / 3')).toBeVisible();
    await createDialog.getByRole('button', { name: '다음 →' }).click();
    await expect(createDialog.getByText('STEP 2 / 3')).toBeVisible();
  }

  await createDialog
    .getByPlaceholder('발로 듀오 구해요 / 다이아 이상')
    .fill('테스트 스쿼드');

  if (testInfo.project.name === 'mobile') {
    await createDialog.getByRole('button', { name: '다음 →' }).click();
    await expect(createDialog.getByText('STEP 3 / 3')).toBeVisible();
  }

  await createDialog.getByRole('button', { name: /방 만들기/ }).click();

  await page.waitForURL('**/room', { timeout: 5000 });
  await expect(
    page.getByRole('heading', { name: '발로 듀오 구해요 플5 이상' }),
  ).toBeVisible();

  await page.getByPlaceholder(/메시지를 입력하세요/).fill('테스트 메시지');
  await page.getByRole('button', { name: '전송' }).click();
  await expect(page.getByText('테스트 메시지')).toBeVisible();

  if (testInfo.project.name === 'mobile') {
    await page
      .getByRole('button', { name: /메시지 작업 테스트 메시지/ })
      .click();
    await expect(page.getByRole('menuitem', { name: '신고' })).toBeVisible();
    await page.getByRole('menuitem', { name: '신고' }).click();
    await expect(page.getByText('메시지 신고가 접수됐어요')).toBeVisible();
    await expect(
      page.getByRole('button', { name: '멤버 목록 열기' }),
    ).toBeVisible();
    await page.getByRole('button', { name: '멤버 목록 열기' }).click();
    await page.getByRole('button', { name: '멤버 작업 히든' }).click();
    await expect(
      page.getByRole('menuitem', { name: '프로필 보기' }),
    ).toBeVisible();
    await page.getByRole('menuitem', { name: '친구 추가' }).click();
    await expect(page.getByText('히든 님을 친구로 추가했어요')).toBeVisible();
    await page.getByRole('button', { name: 'Close sheet' }).click();
    await page.getByRole('button', { name: '방 정보 열기' }).click();
  }

  await page.getByRole('link', { name: '링크' }).click();
  await page.waitForURL('**/invite/A3K7QM', { timeout: 5000 });
  await expect(
    page.getByRole('heading', { name: '방에 초대받았어요' }),
  ).toBeVisible();

  await page.getByRole('link', { name: /방 입장하기/ }).click();
  await page.waitForURL('**/room', { timeout: 5000 });

  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: '방 정보 열기' }).click();
  }

  await page.getByRole('button', { name: '방 종료' }).click();
  const closeDialog = page.getByRole('dialog');
  await expect(
    closeDialog.getByRole('heading', {
      name: '방을 종료하시겠어요?',
    }),
  ).toBeVisible();
  await closeDialog.getByRole('button', { name: '방 종료' }).click();

  await page.waitForURL('**/room/recap', { timeout: 5000 });
  await expect(
    page.getByRole('heading', { name: '잘 만났어요' }),
  ).toBeVisible();
});

test('create room asks before discarding a dirty draft', async ({
  page,
}, testInfo) => {
  await seedActiveSession(page);
  await page.goto('/lobby');

  await page.getByRole('button', { name: /방 만들기/ }).click();
  const createDialog = page.getByRole('dialog');

  if (testInfo.project.name === 'mobile') {
    await createDialog.getByRole('button', { name: '다음 →' }).click();
  }

  await createDialog
    .getByPlaceholder('발로 듀오 구해요 / 다이아 이상')
    .fill('닫기 확인 테스트');

  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Close sheet' }).click();
  } else {
    await createDialog.getByRole('button', { name: '취소' }).click();
  }

  const confirmDialog = page.getByRole('dialog').filter({
    has: page.getByRole('heading', { name: '작성 중인 방을 닫을까요?' }),
  });
  await expect(confirmDialog).toBeVisible();

  await confirmDialog.getByRole('button', { name: '계속 작성' }).click();
  await expect(
    page.getByPlaceholder('발로 듀오 구해요 / 다이아 이상'),
  ).toHaveValue('닫기 확인 테스트');

  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Close sheet' }).click();
  } else {
    await createDialog.getByRole('button', { name: '취소' }).click();
  }

  await page.getByRole('button', { name: '작성 내용 버리기' }).click();
  await expect(
    page.getByRole('heading', { name: '새 방 만들기' }),
  ).not.toBeVisible();
});

test('mobile lobby exposes handoff search and filter sheets', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile-only lobby contract');

  await seedActiveSession(page);
  await page.goto('/lobby');

  await page.getByText('방 제목 · 게임 · 멤버 검색').click();
  const searchSheet = page.getByRole('dialog', { name: '로비 검색' });
  await expect(searchSheet).toBeVisible();

  await searchSheet
    .getByPlaceholder('방 제목 · 게임 · 멤버 검색')
    .fill('에이펙스');
  await expect(searchSheet.getByText('에이펙스 트리오 다이아')).toBeVisible();

  await page.getByRole('button', { name: 'Close sheet' }).click();
  await expect(page.getByText('SEARCH: 에이펙스')).toBeVisible();

  await page.getByRole('button', { name: /더 보기/ }).click();
  const filterSheet = page.getByRole('dialog', { name: '필터 더 보기' });
  await expect(filterSheet).toBeVisible();

  await filterSheet.getByRole('button', { name: /빈자리만 보기/ }).click();
  await filterSheet.getByRole('button', { name: '적용하기' }).click();

  await expect(page.getByText('빈자리만').first()).toBeVisible();
  await expect(page.getByText('SEARCH: 에이펙스')).toBeVisible();
});

test('authenticated shell exposes the mobile menu and notification drawers', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile-only shell contract');

  await seedActiveSession(page);
  await page.goto('/lobby');

  await page.getByRole('button', { name: 'Open mobile menu' }).click();
  const menuDrawer = page.getByRole('dialog', { name: 'GNS 메뉴' });
  await expect(menuDrawer).toBeVisible();
  await expect(menuDrawer.getByText('PROFILE')).toBeVisible();
  await expect(menuDrawer.getByText('CODE ENTRY')).toBeVisible();
  await expect(menuDrawer.getByRole('link', { name: /01 로비/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menuDrawer).not.toBeVisible();

  await page.getByRole('button', { name: 'Open mobile notifications' }).click();
  const notificationDrawer = page.getByRole('dialog', { name: '알림' });
  await expect(notificationDrawer).toBeVisible();
  await expect(
    notificationDrawer.getByText('팀 초대가 도착했습니다.'),
  ).toBeVisible();
});

test('authenticated profile exposes the handoff tab breadth', async ({
  page,
}) => {
  await seedActiveSession(page);
  await page.goto('/profile');

  await expect(page.getByRole('heading', { name: '내 프로필' })).toBeVisible();
  await expect(page.getByText('신뢰 상태 양호')).toBeVisible();

  await page.getByRole('button', { name: /계정 \/ 로그인/ }).click();
  await expect(page.getByText('활성 세션')).toBeVisible();
  await expect(page.getByText('동의 내역')).toBeVisible();

  await page.getByRole('button', { name: /알림/ }).click();
  await expect(page.getByText('방 이벤트')).toBeVisible();
  await expect(page.getByText('안전 / 운영')).toBeVisible();

  await page.getByRole('button', { name: /차단 관리/ }).click();
  await expect(page.getByText('차단 해제')).toHaveCount(3);

  await page.getByRole('button', { name: /신고 내역/ }).click();
  await expect(page.getByText('나에 대한 신고 · 익명 요약')).toBeVisible();

  await page.getByRole('button', { name: /활동 내역/ }).click();
  await expect(page.getByText('VALORANT · 5/5 · 42분 체류')).toBeVisible();
  await expect(page.getByText('OP_PRO · 광고성 메시지')).toBeVisible();

  await page.getByRole('button', { name: /약관 · 도움말/ }).click();
  await expect(page.getByText('빠른 지원 채널')).toBeVisible();
  await expect(page.getByText('신고 결과는 어디서 확인하나요?')).toBeVisible();
});

test('authenticated supporting routes render handoff surfaces', async ({
  page,
}) => {
  await seedActiveSession(page);

  await page.goto('/announcements');
  await expect(page.getByRole('heading', { name: '공지사항' })).toBeVisible();
  await expect(page.getByText('매칭 알고리즘 v2 적용 예고')).toBeVisible();

  await page.goto('/announcements/A-0091');
  await expect(page.getByText('달라지는 점')).toBeVisible();

  await page.goto('/support');
  await expect(
    page.getByRole('heading', { name: '어떻게 도와드릴까요?' }),
  ).toBeVisible();
  await expect(page.getByRole('button', { name: /02/ })).toBeVisible();

  await page.goto('/policy/terms');
  await expect(page.getByRole('heading', { name: '이용약관' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: '서비스의 제공 및 변경' }),
  ).toBeVisible();

  await page.goto('/policy/privacy');
  await expect(
    page.getByRole('heading', { name: '개인정보 처리방침' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: '개인정보 보호 책임자' }),
  ).toBeVisible();

  await page.goto('/policy/community');
  await expect(page.getByRole('heading', { name: '운영정책' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '제재 단계' })).toBeVisible();

  await page.goto('/policy/youth');
  await expect(
    page.getByRole('heading', { name: '청소년 보호 정책' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: '청소년 보호 책임자' }),
  ).toBeVisible();
});

test('core demo pages do not introduce horizontal overflow', async ({
  page,
}) => {
  const publicPages = [
    { path: '/', text: '지금 이 게임,' },
    {
      path: '/auth/consent?provider=discord',
      text: '시작 전에',
    },
    {
      path: '/onboarding?provider=discord',
      text: '닉네임을 정해주세요',
    },
    {
      path: '/account/suspended',
      text: '이 계정은 일시 정지됐어요',
    },
  ];

  for (const item of publicPages) {
    await page.goto(item.path);
    await expect(page.getByText(item.text)).toBeVisible();
    await expectNoHorizontalOverflow(page, item.path);
  }

  await seedActiveSession(page);

  const authenticatedPages = [
    { path: '/lobby', text: 'Welcome back, NovaHost' },
    { path: '/room', text: '발로 듀오 구해요 플5 이상' },
    { path: '/invite/A3K7QM', text: '방에 초대받았어요' },
    { path: '/room/recap', text: '잘 만났어요' },
    { path: '/profile', text: '76561198xxxxxxxxx' },
    { path: '/friends', text: '같이 할 사람을' },
    { path: '/announcements', text: '공지사항' },
    { path: '/announcements/A-0091', text: '달라지는 점' },
    { path: '/support', text: '어떻게 도와드릴까요?' },
    { path: '/policy/terms', text: '이용약관' },
    { path: '/policy/privacy', text: '개인정보 처리방침' },
    { path: '/policy/community', text: '신고와 제재의 근거' },
    { path: '/policy/youth', text: '청소년 보호 정책' },
  ];

  for (const item of authenticatedPages) {
    await page.goto(item.path);
    await expect(page.getByText(item.text)).toBeVisible();
    await expectNoHorizontalOverflow(page, item.path);
  }
});
