import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Enrollment } from '../enrollment/entity/enrollment.entity';
import { EnrollmentRepository } from '../enrollment/repositories/enrollment.repository';
import { Student } from '../student/entity/student.entity';
import { StudentRepository } from '../student/repositories/student.repository';
import { CourseController } from './course.controller';
import { CourseService } from './course.service';
import { Course } from './entity/course.entity';
import { CourseRepository } from './repositories/course.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Course, Student, Enrollment])],
  controllers: [CourseController],
  providers: [
    CourseService,
    CourseRepository,
    StudentRepository,
    EnrollmentRepository,
  ],
})
export class CourseModule {}
