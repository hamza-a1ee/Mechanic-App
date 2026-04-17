// External packages
import { Pool } from 'pg';

// NestJS
import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// import { ConfigService } from '../core/config/services/config.service';

@Injectable({
  durable: true,
})
export class PoolProvider implements OnModuleDestroy {
  private pool: Pool | null = null;

  private readonly logger = new Logger(PoolProvider.name);

  constructor(private readonly config: ConfigService) {}

  private initializePool(): Pool {
    if (!this.pool) {
      this.pool = new Pool({
        connectionString: this.config.get('DATABASE_URL'),
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
        max: 10,
        min: 0,
      });

      this.pool.on('error', (err) => {
        this.logger.error({ err });
        this.logger.error('Unexpected error on idle PostgreSQL client');
      });
    }

    return this.pool;
  }

  async onModuleDestroy() {
    if (this.pool) {
      await this.pool.end();
      this.logger.log('PostgreSQL pool has been closed.');
    }
  }

  getPool(): Pool {
    return this.initializePool();
  }
}
