import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '@src/modules/core/prisma/prisma.service';
import { CreateUserDto } from '../users/dtos/user.dto';
import { UsersService } from '../users/users.service';
import { RoleEnum } from '../users/enums/role.enum';
import { AddressInfo, Customer } from '@src/generated/prisma/client';
import { JwtService } from '@src/modules/core/jwt/services/jwt.service';
import { comparePassword, hashPassword } from '@src/utils/hashing/bcrypt';
import { sanitizeUser } from '@src/utils/methods/sanitize-user';
import { AuthLoginDto } from '@src/utils/common/dtos/auth.dto';
import { UpdateAddressDto } from './dtos/address.dto';
import { IApiResponse } from '@src/utils/common/types/api-response.type';

@Injectable()
export class CustomerService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async createCustomer(user: CreateUserDto): Promise<Customer> {
    try {
      const hashedPassword = hashPassword(user.password);
      const createdUser = await this.usersService.createUser({
        ...user,
        password: hashedPassword,
        role: RoleEnum.CUSTOMER,
      });

      const createdCustomer = await this.prismaService.customer.create({
        data: {
          userId: createdUser.id,
        },
      });
      if (!createdUser || !createdCustomer)
        throw new BadRequestException('Failed to create customer');

      return createdCustomer;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new BadRequestException(error);
    }
  }

  async login(user: AuthLoginDto) {
    try {
      const foundCustomer = await this.usersService.getByEmail(user.email);
      if (!foundCustomer) throw new BadRequestException('Customer not found');

      const isPasswordValid = comparePassword(
        user.password,
        foundCustomer.password,
      );

      if (!isPasswordValid)
        throw new BadRequestException('Invalid credentials');

      const token = this.jwtService.generateJWT({
        email: foundCustomer.email,
        id: foundCustomer.id,
        name: foundCustomer.first_name + ' ' + foundCustomer.last_name,
      });

      const sanitizedUser = sanitizeUser(foundCustomer);
      return { ...sanitizedUser, token };
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException(error);
    }
  }

  async updateAddress(
    address: UpdateAddressDto,
  ): Promise<IApiResponse<Customer>> {
    try {
      const updated = await this.prismaService.customer.update({
        where: {
          id: address.userId,
        },
        data: {
          address: {
            upsert: {
              create: {
                address: address.address,
                city: address.city,
                province: address.province,
                state: address.state,
                street: address.street,
                zip_code: address.zipCode,
              },
              update: {
                address: address.address,
                city: address.city,
                province: address.province,
                state: address.state,
                street: address.street,
                zip_code: address.zipCode,
              },
            },
          },
        },
      });

      if (!updated) throw new BadRequestException('Failed to update address');
      return {
        success: true,
        data: updated,
        message: 'Updated Address Successfully',
      };
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException(error);
    }
  }
}
