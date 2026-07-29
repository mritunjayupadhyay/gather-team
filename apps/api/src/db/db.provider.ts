import { neon } from '@neondatabase/serverless';
import { Logger } from '@nestjs/common';
import type { Provider } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/neon-http';

import { AppConfigService } from '../config/app-config.service';
import { DRIZZLE_CLIENT } from './db.constants';
import * as schema from './schema';

export type DrizzleClient = ReturnType<typeof drizzle<typeof schema>>;

const logger = new Logger('DbModule');

export const drizzleProvider: Provider = {
  provide: DRIZZLE_CLIENT,
  inject: [AppConfigService],
  useFactory: (config: AppConfigService): DrizzleClient | undefined => {
    if (!config.databaseUrl) {
      logger.warn('DATABASE_URL is not set — the app is running without a database.');
      return undefined;
    }

    const sql = neon(config.databaseUrl);
    return drizzle(sql, { schema });
  },
};
