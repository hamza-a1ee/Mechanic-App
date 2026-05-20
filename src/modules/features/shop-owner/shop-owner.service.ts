import {
  BadRequestException,
  HttpException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@src/modules/core/jwt/services/jwt.service';
import { PrismaService } from '@src/modules/core/prisma/prisma.service';
import { AuthLoginDto } from '@src/utils/common/dtos/auth.dto';
import { comparePassword, hashPassword } from '@src/utils/hashing/bcrypt';
import { sanitizeUser } from '@src/utils/methods/sanitize-user';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dtos/user.dto';
import { RoleEnum } from '../users/enums/role.enum';

@Injectable()
export class ShopOwnerService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(payload: AuthLoginDto) {
    try {
      const foundShopOwner = await this.usersService.getByEmail(payload.email);
      if (!foundShopOwner)
        throw new BadRequestException('Shop Owner not found');

      const isPasswordValid = comparePassword(
        payload.password,
        foundShopOwner.password,
      );

      if (!isPasswordValid)
        throw new BadRequestException('Invalid credentials');

      const token = this.jwtService.generateJWT({
        email: foundShopOwner.email,
        id: foundShopOwner.id,
        name: foundShopOwner.first_name + ' ' + foundShopOwner.last_name,
      });

      const sanitizedUser = sanitizeUser(foundShopOwner);
      return { ...sanitizedUser, token };
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new InternalServerErrorException(error);
    }
  }

  async signup(payload: CreateUserDto) {
    try {
      const hashedPassword = hashPassword(payload.password);
      const createdUser = await this.usersService.createUser({
        ...payload,
        password: hashedPassword,
        role: RoleEnum.MECHANIC,
      });

      const createdShopOwner = await this.prismaService.shopOwner.create({
        data: {
          userId: createdUser.id,
        },
      });
      if (!createdUser || !createdShopOwner)
        throw new BadRequestException('Failed to create customer');

      return createdShopOwner;
    } catch (error) {
      if (error instanceof HttpException) throw error;
      throw new BadRequestException(error);
    }
  }
}
