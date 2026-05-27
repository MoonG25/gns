import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';

const currentFile = fileURLToPath(import.meta.url);
const currentDir = dirname(currentFile);
const compat = new FlatCompat({
  baseDirectory: currentDir,
});

export default [
  {
    ignores: [
      '**/.next/**',
      '**/dist/**',
      '**/coverage/**',
      '**/node_modules/**',
    ],
  },
  ...compat.extends('next/core-web-vitals').map((config) => ({
    ...config,
    rules: {
      ...config.rules,
      '@next/next/no-html-link-for-pages': 'off',
      'import/no-anonymous-default-export': 'off',
    },
  })),
];
