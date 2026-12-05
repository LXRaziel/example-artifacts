// Starts the artifacts page: checks the license and version once, then listens.

import { loadConfig } from './config/env.ts';
import { createApp } from './serve/app.ts';
import { createStatus } from './status.ts';
import { currentVersion } from './version/current.ts';

const config = loadConfig();
const current = currentVersion();
const status = createStatus(config, current);

const license = await status.license.get();
console.info(`License: ${license.message}`);
const version = await status.version.get();
console.info(version ? version.message : 'Version check not available.');
if (version?.updateAvailable) console.info('Run "npm run update" to download the new artifacts.');

createApp(config, status, current).listen(config.port, () => {
  console.info(`Listening on http://localhost:${config.port}`);
});
