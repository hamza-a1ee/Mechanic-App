// NestJS
import { registerAs } from '@nestjs/config';

const baseConfig = registerAs('base', () => ({
  port: process.env.PORT ?? 5000,
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProduction: (process.env.NODE_ENV ?? 'development') === 'production',
  //   hostUrl: process.env.HOST_URL,
  //   frontendAppUrl: process.env.FRONTEND_APP_URL,
  databaseUrl: process.env.DATABASE_URL,
  secret: process.env.SECRET_KEY,
  jwtExpirationTime: Number(process.env.JWT_EXPIRATION_TIME) || 3600,
  //   timezone: process.env.TZ ?? 'UTC',
}));

export type BaseConfig = ReturnType<typeof baseConfig>;

export default baseConfig;
