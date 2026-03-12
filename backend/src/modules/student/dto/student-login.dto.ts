import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class StudentLoginDto {
  @IsEmail()
  @MaxLength(100)
  email: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  password: string;
}
