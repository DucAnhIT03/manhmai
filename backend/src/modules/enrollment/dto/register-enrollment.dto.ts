import { IsInt, Min } from 'class-validator';

export class RegisterEnrollmentDto {
  @IsInt()
  @Min(1)
  studentId: number;

  @IsInt()
  @Min(1)
  courseId: number;
}
