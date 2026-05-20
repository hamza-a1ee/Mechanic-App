import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';

import { RoleModule } from './role/role.module';
import { ShopOwnerModule } from './shop-owner/shop-owner.module';
import { ShopModule } from './shop/shop.module';
import { CustomerModule } from './customer/customer.module';

@Module({
  imports: [
    UsersModule,
    RoleModule,
    CustomerModule,
    ShopOwnerModule,
    ShopModule,
  ],
})
export class FeatureModule {}
