import 'dotenv/config';

import { createApp } from './app';
import { logger } from './logger';

const port = Number(process.env.PORT ?? 4000);

const app = createApp();

app.listen(port, () => {
  logger.info('server_started', { port });
});
