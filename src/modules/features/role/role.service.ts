import { Injectable } from '@nestjs/common';
import { PrismaService } from '@src/modules/core/prisma/prisma.service';
import { RoleEnum } from '../users/enums/role.enum';
import { Role } from '@src/generated/prisma/client';

@Injectable()
export class RoleService {
  constructor(private readonly prismaService: PrismaService) {}

  async getRoleByEnum(roleEnum: RoleEnum): Promise<Role> {
    try {
      const role = await this.prismaService.role.findUnique({
        where: {
          name: roleEnum,
        },
      });

      if (!role) throw new Error('Role not found');

      return role;
    } catch (error) {
      if (error instanceof Error) throw error;
      throw new Error('Failed to fetch role');
    }
  }
}
