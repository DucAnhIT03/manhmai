import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CancelEnrollmentDto } from './dto/cancel-enrollment.dto';
import { RegisterEnrollmentDto } from './dto/register-enrollment.dto';
import { EnrollmentService } from './enrollment.service';

@Controller('enrollments')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Post('register')
  register(@Body() payload: RegisterEnrollmentDto) {
    return this.enrollmentService.register(payload);
  }

  @Patch('cancel')
  cancel(@Body() payload: CancelEnrollmentDto) {
    return this.enrollmentService.cancel(payload);
  }

  @Get('course/:courseId/students')
  getStudentsByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.enrollmentService.getStudentsByCourse(courseId);
  }

  @Get('student/:studentId/courses')
  getCoursesByStudent(@Param('studentId', ParseIntPipe) studentId: number) {
    return this.enrollmentService.getCoursesByStudent(studentId);
  }
}
