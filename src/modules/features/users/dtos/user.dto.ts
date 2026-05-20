import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  email: string;
  @IsString()
  @IsNotEmpty()
  password: string;
  @IsString()
  first_name: string;

  @IsString()
  last_name: string;
}

export class UpdateUserDto extends CreateUserDto {
  @IsString()
  @IsNotEmpty()
  id: string;
}

export class GetUserByIdDto {
  @IsUUID()
  id: string;
}
