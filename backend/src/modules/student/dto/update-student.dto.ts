import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsBoolean()
  sex?: boolean;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;
}
