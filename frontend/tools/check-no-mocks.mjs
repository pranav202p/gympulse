// Fails if any mock file was an input to a build.
// Usage: node tools/check-no-mocks.mjs [dir]   (dir must hold the build's browser-stats.json)
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] ?? 'dist/frontend';
const { inputs } = JSON.parse(readFileSync(join(dir, 'browser-stats.json'), 'utf8'));
const files = Object.keys(inputs).map((file) => file.replaceAll('\\', '/'));

if (!files.includes('src/main.ts')) {
  console.error(`${dir}/browser-stats.json does not list src/main.ts, so it cannot be checked.`);
  process.exit(1);
}

const mocks = files.filter((file) => /^src\/(mocks\/|environments\/environment\.mock)/.test(file));
if (mocks.length > 0) {
  console.error(`Mock files in the build: ${mocks.join(', ')}`);
  process.exit(1);
}
console.log(`No mock files among ${files.length} build inputs.`);
