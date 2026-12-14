// Taste of Home entry: one cooking trick in a single line.
// The grader runs this file; it writes the entry to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const parts = [
  "Grandma's tomato-and-egg noodles:",
  'scramble the eggs in the oil the tomatoes just fried in,',
  'then a pinch of sugar and a splash of noodle water',
  '— glossy, sweet-sour, unmistakably home.',
];
const entry = parts.join(' ').trim();

if ([...entry].length > 200) {
  throw new Error('entry exceeds the 200 character cap');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
