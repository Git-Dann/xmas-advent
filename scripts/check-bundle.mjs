/**
 * Fails the build if private answers, solution identifiers or personal family details appear in
 * the public build output (dist/). Puzzle content and answers must only ever live in the
 * server-side Pages Functions bundle.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FORBIDDEN = [
  'Edge Hill', 'Edgehill', 'Gulliver', 'Formby', 'Little Things', 'One Direction', 'Foxglove Way', 'Elephant Juice',
  'Chunky and Grey', 'Universal Studios', 'Lindsay', 'Oliver', 'George', '9186', '2510', 'tp-k2', 'w-s9', 'o-4r',
  'bin-a', 'pos-n', 'Merry Christmas, Bub', 'porch door', 'Story of Us', 'Wedding Breakfast', 'Her story comes first',
  'T K W A R O', 'tp-r5', 'TWOPEOPLE', 'TALKING', 'HNQTKFC', 'WPKXGTUCN', 'RFC QRPCCR', 'RFC WCYP GR', 'RFC AMJMSP', 'PRXWK WKUHH', 'FIKMR AMXL',
  'Morning, Bub', 'hw-5k', 'd-q3', 'LITTLE THINGS', 'Foxglove', 'foxglove', 'FOXGLOVE',
];
/** Answer words that must not appear in any public file name, in any case. */
const FORBIDDEN_IN_PATHS = ['formby', 'gulliver', 'edge-hill', 'edgehill', 'elephant-juice', 'foxglove', 'glove', 'knocker'];
const TEXT = /\.(js|css|html|json|txt|webmanifest|svg|map)$/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const problems = [];
for (const file of walk('dist')) {
  const lower = file.toLowerCase();
  for (const word of FORBIDDEN_IN_PATHS) if (lower.includes(word)) problems.push(`${file}: file name contains "${word}"`);
}
for (const file of walk('dist').filter((f) => TEXT.test(f))) {
  const text = readFileSync(file, 'utf8');
  for (const word of FORBIDDEN) if (text.includes(word)) problems.push(`${file}: contains "${word}"`);
}
if (problems.length) {
  console.error('Private content found in the public build:\n' + problems.join('\n'));
  process.exit(1);
}
console.log('Bundle privacy check passed: no answers or private details in dist/.');
