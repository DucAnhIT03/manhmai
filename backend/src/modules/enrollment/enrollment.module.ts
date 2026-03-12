import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from '../course/entity/course.entity';
import { CourseRepository } from '../course/repositories/course.repository';
import { Student } from '../student/entity/student.entity';
import { StudentRepository } from '../student/repositories/student.repository';
import { EnrollmentController } from './enrollment.controller';
import { EnrollmentService } from './enrollment.service';
import { Enrollment } from './entity/enrollment.entity';
import { EnrollmentRepository } from './repositories/enrollment.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Enrollment, Student, Course])],
  controllers: [EnrollmentController],
  providers: [
    EnrollmentService,
    EnrollmentRepository,
    StudentRepository,
    CourseRepository,
  ],
})
export class EnrollmentModule {}
