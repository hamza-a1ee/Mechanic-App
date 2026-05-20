import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { IJwtPayload } from '../utils/jwt.interface';

@Injectable()
export class JwtService {
  constructor(
    private readonly jwtService: NestJwtService,
    private readonly configService: ConfigService,
  ) {}

  private generateAuthToken({
    payload,
    secret,
    expiresIn,
  }: {
    payload: IJwtPayload;
    secret: string;
    expiresIn: number;
  }) {
    const jwt = this.jwtService.sign(payload, {
      secret,
      expiresIn,
    });

    return jwt;
  }

  generateJWT(payload: IJwtPayload): string {
    try {
      if (!payload.id)
        throw new UnauthorizedException('Invalid payload: Missing user ID');

      return this.generateAuthToken({
        payload,
        secret: this.configService.get<string>('base.secret') ?? '',
        expiresIn:
          this.configService.get<number>('base.jwtExpirationTime') ?? 3600,
      });
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException('Failed to generate JWT');
    }
  }
}
