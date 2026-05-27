import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@gns/msw/mock-auth': fileURLToPath(
        new URL('./packages/msw/mock-auth.ts', import.meta.url),
      ),
      '@gns/api-client': fileURLToPath(
        new URL('./packages/api-client/src/index.ts', import.meta.url),
      ),
      '@gns/msw': fileURLToPath(
        new URL('./packages/msw/index.ts', import.meta.url),
      ),
      '@gns/tokens': fileURLToPath(
        new URL('./packages/tokens/index.ts', import.meta.url),
      ),
      '@gns/types': fileURLToPath(
        new URL('./packages/types/src/index.ts', import.meta.url),
      ),
      '@gns/ui': fileURLToPath(
        new URL('./packages/ui/src/index.ts', import.meta.url),
      ),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['packages/**/*.test.{ts,tsx}', 'apps/**/*.test.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts'],
    exclude: ['apps/**/tests/e2e/**', '**/node_modules/**', '**/.next/**'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: {
        lines: 70,
        branches: 65,
        functions: 70,
        statements: 70,
      },
    },
  },
});
