import react from '@vitejs/plugin-react';
import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vitest/config';
import packageJson from './package.json' with { type: 'json' };

const git = (...args: string[]): string => execFileSync('git', args, { encoding: 'utf8' }).trim();

const versionBump = git('log', '-1', '--format=%H', '-G"version":', '--', 'package.json');
const commitsSinceBump = git(
  'rev-list',
  '--count',
  versionBump === '' ? 'HEAD' : `${versionBump}..HEAD`,
);
const [major, minor] = packageJson.version.split('.');
const appVersion = `${major}.${minor}.${commitsSinceBump}`;

const domTests = [
  'src/data/**/*.test.ts',
  'src/storage/**/*.test.ts',
  'src/import/**/*.test.ts',
  'src/ui/swipeBack/*.test.ts',
];
const allTests = ['src/**/*.test.{ts,tsx}'];

export default defineConfig({
  plugins: [react()],
  base: '/money-tracker/',
  define: {
    __APP_VERSION__: JSON.stringify(appVersion),
    __APP_COMMIT__: JSON.stringify(git('rev-parse', '--short', 'HEAD')),
  },
  server: { allowedHosts: ['.trycloudflare.com', '.ngrok-free.app'] },
  test: {
    projects: [
      {
        extends: true,
        test: { name: 'node', environment: 'node', include: allTests, exclude: domTests },
      },
      { extends: true, test: { name: 'dom', environment: 'jsdom', include: domTests } },
    ],
  },
});
