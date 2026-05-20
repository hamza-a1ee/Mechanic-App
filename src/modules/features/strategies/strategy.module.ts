import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [PassportModule.register({ defaultStrategy: 'jwt_user' })],
  providers: [JwtStrategy],
  exports: [PassportModule, JwtStrategy],
})
export class StrategyModule {}
