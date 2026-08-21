import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'shared',
          root: './packages/shared',
          environment: 'jsdom',
          include: ['src/**/*.spec.ts'],
        },
      },
      {
        extends: './packages/www/vite.config.ts',
        test: {
          name: 'www',
          root: './packages/www',
          environment: 'jsdom',
          include: ['src/**/*.spec.ts'],
        },
      },
      {
        extends: './packages/actives/vite.config.ts',
        test: {
          name: 'actives',
          root: './packages/actives',
          environment: 'jsdom',
          include: ['src/**/*.spec.ts'],
        },
      },
      {
        extends: './packages/alumni/vite.config.ts',
        test: {
          name: 'alumni',
          root: './packages/alumni',
          environment: 'jsdom',
          include: ['src/**/*.spec.ts'],
        },
      },
    ],
  },
})
