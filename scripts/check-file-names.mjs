import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const clashes = [];

function stem(name) {
  const lower = name.toLowerCase();
  return lower.endsWith('.css') ? lower : lower.replace(/\.[^.]+$/, '');
}

function walk(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const seen = new Map();
  for (const entry of entries) {
    if (entry.isDirectory()) walk(join(dir, entry.name));
    else if (seen.has(stem(entry.name)))
      clashes.push(`${join(dir, seen.get(stem(entry.name)))} ↔ ${entry.name}`);
    else seen.set(stem(entry.name), entry.name);
  }
}

walk('src');
if (clashes.length > 0) {
  console.error(`Имена файлов совпадают без учёта регистра и расширения:\n${clashes.join('\n')}`);
  process.exit(1);
}
