// `npm run update`: verify the license, then download the changed artifacts.

import { loadConfig } from '../config/env.ts';
import { verifyLicense } from '../license/verify.ts';
import { currentVersion } from '../version/current.ts';
import { updateArtifacts } from './artifactUpdate.ts';

const config = loadConfig();

const license = await verifyLicense(config);
if (!license.valid) {
  console.error(`License: ${license.message}`);
  process.exit(1);
}

const result = await updateArtifacts(config, currentVersion());
console.info(result.message);
for (const name of result.downloaded) console.info(`downloaded ${name}`);
for (const name of result.removed) console.info(`not in this release: ${name}`);
console.info(`${result.unchanged} unchanged`);
for (const error of result.failed) console.error(error);
if (result.failed.length > 0) process.exit(1);
