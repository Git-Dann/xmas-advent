// Regenerates docs/ASSET-REGISTER.md from docs/asset-register.json.
import { readFileSync, writeFileSync } from 'node:fs';

const entries = JSON.parse(readFileSync('docs/asset-register.json', 'utf8'));
const out = [
  '# Asset register',
  '',
  'Every third-party asset shipped in the public build. Generated from `docs/asset-register.json` (edit that file, then regenerate). Required notices are in `public/assets/NOTICES.txt`.',
  '',
  'No asset is AI-generated. Interface icons, seals, the frost mask, snow particles and the procedural village fallback are programmatic interface graphics drawn in code.',
  '',
];
for (const e of entries) {
  const files = e.localPaths ?? [];
  const shown = files.slice(0, 12).map((f) => `\`${f}\``).join(', ');
  out.push(
    `## ${e.name}`,
    '',
    `- Creator: ${e.creator}`,
    `- Source: ${e.sourceUrl}`,
    `- Licence: ${e.licence} (${e.licenceUrl})`,
    `- Downloaded: ${e.downloadDate}`,
    `- Attribution: ${e.attribution}`,
    `- Permitted usage: ${e.permittedUsage}`,
    `- Size: ${e.originalFileSize} bytes original, ${e.optimisedFileSize} bytes optimised`,
    `- Modifications: ${e.modifications}`,
    `- Files: ${shown}${files.length > 12 ? ' and more' : ''}`,
    '',
  );
}
writeFileSync('docs/ASSET-REGISTER.md', out.join('\n'));
console.log(`Wrote docs/ASSET-REGISTER.md (${entries.length} entries)`);
