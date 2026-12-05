// `npm run build`: writes the release artifacts into dist/, one text file and one
// JSON manifest, both named with the package.json version. CI attaches them to the
// GitHub release; LXRaziel then serves them through /api/update/artifact.

import { mkdir, rm, writeFile } from 'node:fs/promises';
import { currentVersion } from '../src/version/current.ts';

const version = currentVersion();
const dist = new URL('../dist/', import.meta.url);
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const files = {
  [`example-${version}.txt`]: `Example artifact, version ${version}.\n`,
  [`manifest-${version}.json`]: `${JSON.stringify({ name: 'example-artifacts', version }, null, 2)}\n`,
};
for (const [name, content] of Object.entries(files)) {
  await writeFile(new URL(name, dist), content);
  console.info(`dist/${name}`);
}
