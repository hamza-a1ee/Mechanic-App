import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { RoleModule } from '../role/role.module';
import { StrategyModule } from '../strategies/strategy.module';

@Module({
  imports: [RoleModule, StrategyModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
