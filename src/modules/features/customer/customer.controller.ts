import {
  Body,
  Controller,
  HttpCode,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateUserDto } from '../users/dtos/user.dto';
import { AuthLoginDto } from '@src/utils/common/dtos/auth.dto';
import { UpdateAddressDto } from './dtos/address.dto';
import { JwtAuthGuard } from '../guards/jwt.guard';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Post('signup')
  async signup(@Body() createUserDto: CreateUserDto) {
    return this.customerService.createCustomer(createUserDto);
  }

  @HttpCode(200)
  @Post('login')
  async login(@Body() payload: AuthLoginDto) {
    return this.customerService.login(payload);
  }

  // @UseGuards(JwtAuthGuard)
  @Patch('address')
  async updateAddress(@Body() payload: UpdateAddressDto) {
    return this.customerService.updateAddress(payload);
  }
}
