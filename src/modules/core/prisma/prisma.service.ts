// External packages
import { PrismaPg } from '@prisma/adapter-pg';
import { Prisma, PrismaClient } from '@prismaClient/client';

// NestJS
import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PoolProvider } from './pool.provider';

// Sibling modules

// Sibling modules

@Injectable({
  durable: true,
})
export class PrismaService
  extends PrismaClient<Prisma.PrismaClientOptions>
  implements OnModuleDestroy, OnModuleInit
{
  private readonly logger = new Logger(PrismaService.name);

  constructor(private readonly poolProvider: PoolProvider) {
    super({
      adapter: new PrismaPg(poolProvider.getPool()),
      transactionOptions: {
        timeout: 30_000, // 30 seconds
        maxWait: 30_000, // 30 seconds
      },
      log: ['info', 'warn', { emit: 'event', level: 'error' }],
      errorFormat: 'pretty',
    });
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }

  /**
   * Registers a listener for Prisma query events and logs the executed queries or errors.
   */
  onModuleInit() {
    this.$on('error' as never, (err) => {
      this.logger.error({ err });
    });
  }
}
