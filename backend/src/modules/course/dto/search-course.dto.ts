import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SearchCourseDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
}
