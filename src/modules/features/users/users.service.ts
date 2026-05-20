import {
  BadRequestException,
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { User } from '@src/generated/prisma/client';
import { PrismaService } from '@src/modules/core/prisma/prisma.service';
import { RoleService } from '../role/role.service';
import { CreateUserDto } from './dtos/user.dto';
import { RoleEnum } from './enums/role.enum';

@Injectable()
export class UsersService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly roleService: RoleService,
  ) {}

  async createUser(userDto: CreateUserDto & { role: RoleEnum }): Promise<User> {
    try {
      const [foundRole, user] = await Promise.all([
        this.roleService.getRoleByEnum(userDto.role),
        this.prismaService.user.findUnique({
          where: { email: userDto.email },
        }),
      ]);

      if (user) throw new ConflictException('User already exists');

      const createdUser = await this.prismaService.user.create({
        data: {
          email: userDto.email,
          password: userDto.password,
          first_name: userDto.first_name,
          last_name: userDto.last_name,
          roleId: foundRole.id,
        },
      });

      if (!createdUser) throw new BadRequestException('Failed to create user');
      return createdUser;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Failed to create user');
    }
  }

  async getAllUsers(): Promise<User[]> {
    try {
      const users = await this.prismaService.user.findMany();
      return users;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Failed to fetch user');
    }
  }

  async getById(id: string): Promise<Partial<User>> {
    try {
      const user = await this.prismaService.user.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          first_name: true,
          last_name: true,
          profile_picture: true,
        },
      });

      if (!user) throw new NotFoundException('User not found');

      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Failed to fetch single user');
    }
  }

  async getByEmail(email: string): Promise<User> {
    try {
      const user = await this.prismaService.user.findUnique({
        where: { email },
      });

      if (!user) throw new NotFoundException('User not found');

      return user;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException('Failed to fetch single user');
    }
  }
}
