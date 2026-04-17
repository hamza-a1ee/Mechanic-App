import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/modules/core/prisma/prisma.service';
import { CreateUserDto } from './dtos/user.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async createUser(userDto: CreateUserDto) {
    const createdUser = await this.prismaService.user.create({
      data: userDto,
    });

    if (!createdUser) throw new Error('Failed to create user');
    return {
      message: 'User created successfully',
    };
  }
}
