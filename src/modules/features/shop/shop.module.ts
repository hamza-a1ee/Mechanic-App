import { Module } from '@nestjs/common';
import { ShopService } from './shop.service';
import { ShopController } from './shop.controller';
import { ShopOwnerModule } from '../shop-owner/shop-owner.module';

@Module({
  imports: [ShopOwnerModule],
  controllers: [ShopController],
  providers: [ShopService],
})
export class ShopModule {}
