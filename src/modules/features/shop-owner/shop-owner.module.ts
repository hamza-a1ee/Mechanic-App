import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { ShopOwnerController } from './shop-owner.controller';
import { ShopOwnerService } from './shop-owner.service';
import { JwtModule } from '@src/modules/core/jwt/jwt.module';

@Module({
  imports: [UsersModule, JwtModule, UsersModule],
  controllers: [ShopOwnerController],
  providers: [ShopOwnerService],
  exports: [ShopOwnerService],
})
export class ShopOwnerModule {}
