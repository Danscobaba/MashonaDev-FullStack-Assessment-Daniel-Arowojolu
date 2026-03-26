import { app } from './app';
import { env } from './config/env';
import { db } from './db/knex';

const startServer = async () => {
  try {
    await db.raw('select 1');

    app.listen(env.PORT, () => {
      console.log(`Mashona Logistics API listening on port ${env.PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server', error);
    process.exit(1);
  }
};

void startServer();
