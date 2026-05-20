// Nest JS
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { IJwtPayload } from '@src/modules/core/jwt/utils/jwt.interface';
import { base64UrlDecode } from '@src/utils/methods/deconde-base64.util';

// Passport JWT
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt_user') {
  constructor(private readonly configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKeyProvider: (
        _request: unknown,
        rawJwtToken: string,
        done: (err: Error | null, secret?: string, user?: IJwtPayload) => void,
      ) => {
        try {
          const decoded = JSON.parse(
            base64UrlDecode(rawJwtToken.split('.')[1]),
          ) as { role?: string };

          const secret: string | undefined =
            this.configService.get<string>('base.secret');

          if (!secret) {
            return done(new Error('JWT secret not configured'));
          }

          return done(null, secret, decoded as IJwtPayload);
        } catch {
          return done(new Error('Invalid token'));
        }
      },
    });
  }

  async validate(payload: IJwtPayload): Promise<IJwtPayload> {
    return {
      id: payload.id,
      email: payload.email,
      name: payload.name,
    };
  }
}
