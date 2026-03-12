import { IsInt, Min } from 'class-validator';

export class CancelEnrollmentDto {
  @IsInt()
  @Min(1)
  enrollmentId: number;
}
