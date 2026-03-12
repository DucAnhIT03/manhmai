import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CourseRepository } from '../course/repositories/course.repository';
import { StudentRepository } from '../student/repositories/student.repository';
import { CancelEnrollmentDto } from './dto/cancel-enrollment.dto';
import { RegisterEnrollmentDto } from './dto/register-enrollment.dto';
import { EnrollmentStatus } from './entity/enrollment.entity';
import { EnrollmentRepository } from './repositories/enrollment.repository';

@Injectable()
export class EnrollmentService {
  constructor(
    private readonly enrollmentRepository: EnrollmentRepository,
    private readonly studentRepository: StudentRepository,
    private readonly courseRepository: CourseRepository,
  ) {}

  async register(payload: RegisterEnrollmentDto) {
    const student = await this.studentRepository.findById(payload.studentId);
    if (!student) {
      throw new NotFoundException('Không tìm thấy học viên');
    }

    const course = await this.courseRepository.findById(payload.courseId);
    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    const existingEnrollment =
      await this.enrollmentRepository.findActiveByStudentAndCourse(
        payload.studentId,
        payload.courseId,
      );

    if (existingEnrollment) {
      throw new ConflictException('Học viên đã đăng ký khóa học này');
    }

    const enrollment = this.enrollmentRepository.create({
      student_id: payload.studentId,
      course_id: payload.courseId,
      status: EnrollmentStatus.WAITING,
    });

    const savedEnrollment = await this.enrollmentRepository.save(enrollment);

    return {
      message: 'Đăng ký khóa học thành công',
      data: savedEnrollment,
    };
  }

  async cancel(payload: CancelEnrollmentDto) {
    const enrollment = await this.enrollmentRepository.findById(payload.enrollmentId);

    if (!enrollment) {
      throw new NotFoundException('Không tìm thấy đăng ký khóa học');
    }

    enrollment.status = EnrollmentStatus.CANCEL;
    const savedEnrollment = await this.enrollmentRepository.save(enrollment);

    return {
      message: 'Hủy đăng ký khóa học thành công',
      data: savedEnrollment,
    };
  }

  async getStudentsByCourse(courseId: number) {
    const course = await this.courseRepository.findById(courseId);
    if (!course) {
      throw new NotFoundException('Không tìm thấy khóa học');
    }

    const enrollments = await this.enrollmentRepository.findStudentsByCourse(courseId);

    return {
      message: 'Lấy danh sách học viên theo khóa học thành công',
      data: enrollments,
    };
  }

  async getCoursesByStudent(studentId: number) {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new NotFoundException('Không tìm thấy học viên');
    }

    const enrollments = await this.enrollmentRepository.findCoursesByStudent(studentId);

    return {
      message: 'Lấy danh sách khóa học của học viên thành công',
      data: enrollments,
    };
  }
}
