import { Global, Module } from '@nestjs/common';
import { PoolProvider } from './pool.provider';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  providers: [PoolProvider, PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
