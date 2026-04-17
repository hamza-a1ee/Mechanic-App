import { Module } from '@nestjs/common';
import { CoreModule } from './modules/core/core.module';
import { FeatureModule } from './modules/features/features.module';

@Module({
  imports: [CoreModule, FeatureModule],
})
export class AppModule {}
