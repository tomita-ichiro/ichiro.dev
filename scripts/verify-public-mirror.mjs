import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

console.log('Running public mirror hygiene & protection verification...\n');

// 1. Confirm NO permissive LICENSE file exists (All Rights Reserved default)
assert.equal(existsSync(resolve(rootDir, 'LICENSE')), false, 'LICENSE file must NOT exist in All Rights Reserved repo');
console.log('  [PASS] No permissive LICENSE file present (full copyright default)');

// 2. Confirm package.json marks UNLICENSED & private
const pkg = JSON.parse(readFileSync(resolve(rootDir, 'package.json'), 'utf8'));
assert.equal(pkg.license, 'UNLICENSED');
assert.equal(pkg.private, true);
console.log('  [PASS] package.json declares license: UNLICENSED and private: true');

// 3. Confirm README explicitly states All Rights Reserved
const readme = readFileSync(resolve(rootDir, 'README.md'), 'utf8');
assert.match(readme, /All Rights Reserved/i);
console.log('  [PASS] README.md explicitly declares All Rights Reserved');

// 4. Confirm personal portraits, resume PDF, copyrighted MP3, OG photo, and .env.local are stripped
const forbiddenFiles = [
  '.env.local',
  'public/audio/ambient.mp3',
  'public/resume/Ichiro-Tomita-Resume.pdf',
  'public/images/og-preview.png',
  'public/images/portraits/hero-pose-1.png',
  'public/images/portraits/hero-pose-2.png',
  'public/images/portraits/lanyard-pose1.jpg',
];
for (const rel of forbiddenFiles) {
  assert.equal(existsSync(resolve(rootDir, rel)), false, `Private/personal asset must NOT exist in public repo: ${rel}`);
}
console.log('  [PASS] All personal portraits, resume PDF, MP3 audio, and .env.local excluded');

// 5. Confirm zero personal phone numbers, Web3Forms keys, or secrets in tracked text files
const secretPatterns = [
  /82db23b9-4921-4c2e-a51c-1fe4ec00509f/i,
  /\+60\s*10-?513\s*0512/,
  /sk-[A-Za-z0-9]{20,}/,
  /ghp_[A-Za-z0-9]{20,}/,
];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (entry === '.git' || entry === 'node_modules' || entry === 'dist') continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|js|mjs|json|html|css|md|svg|yml|yaml|txt)$/i.test(entry)) {
      if (entry === 'verify-public-mirror.mjs') continue;
      const content = readFileSync(full, 'utf8');
      for (const rx of secretPatterns) {
        assert.ok(!rx.test(content), `Sensitive pattern ${rx} matched in ${full}`);
      }
    }
  }
}
walk(rootDir);
console.log('  [PASS] Zero API keys, Web3Forms keys, or personal phone numbers detected');

console.log('\nAll 5/5 public showcase protection checks passed cleanly.');
