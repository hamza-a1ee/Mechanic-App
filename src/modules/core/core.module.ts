import { Global, Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module';
import { PrismaModule } from '@src/modules/core/prisma/prisma.module';
import { JwtModule } from './jwt/jwt.module';

@Global()
@Module({
  imports: [AppConfigModule, PrismaModule, JwtModule],
  exports: [],
})
export class CoreModule {}
