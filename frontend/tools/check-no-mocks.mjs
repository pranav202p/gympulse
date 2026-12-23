// Fails if mock code reached a build. Usage: node tools/check-no-mocks.mjs [dir]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const MARKER = '[gympulse-mock]';
const dir = process.argv[2] ?? 'dist/frontend';

const scripts = readdirSync(dir, { recursive: true }).filter((file) => file.endsWith('.js'));
if (scripts.length === 0) {
  console.error(`No JavaScript found in ${dir}. Run the build first.`);
  process.exit(1);
}

const offenders = scripts.filter((file) => readFileSync(join(dir, file), 'utf8').includes(MARKER));
if (offenders.length > 0) {
  console.error(`Mock code found in ${dir}: ${offenders.join(', ')}`);
  process.exit(1);
}
console.log(`No mock code in ${scripts.length} file(s) under ${dir}.`);
