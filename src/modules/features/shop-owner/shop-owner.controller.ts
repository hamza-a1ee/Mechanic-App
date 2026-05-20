import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ShopOwnerService } from './shop-owner.service';
import { AuthLoginDto } from '@src/utils/common/dtos/auth.dto';
import { CreateUserDto } from '../users/dtos/user.dto';

@Controller('shop-owner')
export class ShopOwnerController {
  constructor(private readonly shopOwnerService: ShopOwnerService) {}

  @HttpCode(200)
  @Post('login')
  async login(@Body() loginDto: AuthLoginDto) {
    return this.shopOwnerService.login(loginDto);
  }

  @Post('signup')
  async signup(@Body() signupDto: CreateUserDto) {
    return this.shopOwnerService.signup(signupDto);
  }
}
