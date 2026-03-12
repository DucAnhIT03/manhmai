import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from '../course/entity/course.entity';
import { CourseRepository } from '../course/repositories/course.repository';
import { StudentController } from './student.controller';
import { Student } from './entity/student.entity';
import { StudentRepository } from './repositories/student.repository';
import { StudentService } from './student.service';

@Module({
  imports: [TypeOrmModule.forFeature([Student, Course])],
  controllers: [StudentController],
  providers: [StudentService, StudentRepository, CourseRepository],
})
export class StudentModule {}
