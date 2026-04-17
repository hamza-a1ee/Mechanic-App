import { Global, Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module';
import { PrismaModule } from '@src/modules/core/prisma/prisma.module';

@Global()
@Module({
  imports: [AppConfigModule, PrismaModule],
})
export class CoreModule {}
