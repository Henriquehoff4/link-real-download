// Checks the manifest and the translations. Run: node scripts/check.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const read = (file) => readFileSync(file, 'utf8');
const problems = [];

const manifest = JSON.parse(read('manifest.json'));
const files = [
  manifest.background.service_worker,
  manifest.action.default_popup,
  ...Object.values(manifest.icons),
  ...Object.values(manifest.action.default_icon),
];
for (const file of files) if (!existsSync(file)) problems.push(`manifest.json: ${file} does not exist`);

const locales = Object.fromEntries(readdirSync('_locales').map((name) => [name, JSON.parse(read(`_locales/${name}/messages.json`))]));
const base = locales[manifest.default_locale];
const marks = (entry) => (entry.message.match(/\$\w+\$/g) ?? []).sort().join();

for (const [name, messages] of Object.entries(locales)) {
  for (const key of Object.keys(base)) {
    if (!messages[key]?.message) problems.push(`${name}: "${key}" is missing`);
    else if (marks(messages[key]) !== marks(base[key])) problems.push(`${name}: "${key}" has different placeholders`);
  }
  for (const key of Object.keys(messages)) if (!base[key]) problems.push(`${name}: "${key}" does not exist in ${manifest.default_locale}`);
}

const code = ['manifest.json', 'popup.html', 'popup.js', 'content.js', 'service-worker.js'].map(read).join('\n');
for (const key of Object.keys(base)) if (!code.includes(key)) problems.push(`"${key}" is never used`);
const used = [/__MSG_(\w+)__/g, /data-i18n="(\w+)"/g, /\bt\('(\w+)'/g, /getMessage\('(\w+)'/g].flatMap((pattern) => [...code.matchAll(pattern)].map((match) => match[1]));
for (const key of new Set(used)) if (!base[key]) problems.push(`"${key}" is used but has no text`);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${files.length} files and ${Object.keys(base).length} texts in ${Object.keys(locales).length} languages`);
