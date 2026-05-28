import { describe, expect, it } from 'vitest';

import { DEMO_AUTH_OUTCOMES, resolveDemoAuthScenario } from './index';

describe('demo auth outcomes', () => {
  it('keeps every auth scenario mapped to a concrete outcome', () => {
    expect(Object.keys(DEMO_AUTH_OUTCOMES).sort()).toEqual([
      'existing',
      'failed',
      'new',
      'suspended',
    ]);
  });

  it('defaults unknown callback scenarios to the new user flow', () => {
    expect(resolveDemoAuthScenario('existing')).toBe('existing');
    expect(resolveDemoAuthScenario('unexpected')).toBe('new');
    expect(resolveDemoAuthScenario(undefined)).toBe('new');
  });
});
