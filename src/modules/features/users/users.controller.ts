import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { IJwtPayload } from '@src/modules/core/jwt/utils/jwt.interface';
import { Request } from 'express';
import { JwtAuthGuard } from '../guards/jwt.guard';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@Req() req: Request & { user: IJwtPayload }) {
    return this.usersService.getById(req.user.id);
  }
}
