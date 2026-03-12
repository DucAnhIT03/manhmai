import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EnrollmentRepository } from '../enrollment/repositories/enrollment.repository';
import { StudentRepository } from '../student/repositories/student.repository';
import { CreateCourseDto } from './dto/create-course.dto';
import { SearchCourseDto } from './dto/search-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseRepository } from './repositories/course.repository';

@Injectable()
export class CourseService {
  constructor(
    private readonly courseRepository: CourseRepository,
    private readonly studentRepository: StudentRepository,
    private readonly enrollmentRepository: EnrollmentRepository,
  ) {}

  async create(payload: CreateCourseDto) {
    const course = this.courseRepository.create(payload);
    const savedCourse = await this.courseRepository.save(course);

    return {
      message: 'Tạo khóa học thành công',
      data: savedCourse,
    };
  }

  async update(courseId: number, payload: UpdateCourseDto) {
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    if (Object.keys(payload).length === 0) {
      throw new BadRequestException('Không có dữ liệu cập nhật');
    }

    Object.assign(course, payload);
    const savedCourse = await this.courseRepository.save(course);

    return {
      message: 'Cập nhật khóa học thành công',
      data: savedCourse,
    };
  }

  async remove(courseId: number) {
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    await this.courseRepository.remove(course);

    return {
      message: 'Xóa khóa học thành công',
    };
  }

  async findAll() {
    const courses = await this.courseRepository.findAll();
    return {
      message: 'Lấy danh sách khóa học thành công',
      data: courses,
    };
  }

  async search(payload: SearchCourseDto) {
    const courses = await this.courseRepository.searchByName(payload.name);

    return {
      message: 'Tìm kiếm khóa học thành công',
      data: courses,
    };
  }

  async overviewStatistics() {
    const totalCourses = await this.courseRepository.countAll();
    const totalStudents = await this.studentRepository.countAll();
    const topCourses = await this.enrollmentRepository.getTopCourses(5);

    return {
      message: 'Lấy thống kê tổng quan thành công',
      data: {
        totalCourses,
        totalStudents,
        topCourses,
      },
    };
  }

  async coursesMoreThanTenStudents() {
    const courses =
      await this.enrollmentRepository.getCoursesWithMoreThanStudentCount(10);

    return {
      message: 'Lấy danh sách khóa học có hơn 10 học viên thành công',
      data: courses,
    };
  }
}
