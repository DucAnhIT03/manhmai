import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CourseRepository } from '../course/repositories/course.repository';
import { ChangePasswordDto } from './dto/change-password.dto';
import { StudentLoginDto } from './dto/student-login.dto';
import { StudentRegisterDto } from './dto/student-register.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entity/student.entity';
import { StudentRepository } from './repositories/student.repository';

@Injectable()
export class StudentService {
  constructor(
    private readonly studentRepository: StudentRepository,
    private readonly courseRepository: CourseRepository,
  ) {}

  async register(payload: StudentRegisterDto) {
    const existingStudent = await this.studentRepository.findByEmail(payload.email);
    if (existingStudent) {
      throw new ConflictException('Email đã tồn tại');
    }

    const hashedPassword = await bcrypt.hash(payload.password, 10);
    const student = this.studentRepository.create({
      ...payload,
      password: hashedPassword,
    });

    const savedStudent = await this.studentRepository.save(student);

    return {
      message: 'Đăng ký tài khoản thành công',
      data: this.toPublicStudent(savedStudent),
    };
  }

  async login(payload: StudentLoginDto) {
    const student = await this.studentRepository.findByEmail(payload.email);
    if (!student) {
      throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
    }

    const isMatch = await bcrypt.compare(payload.password, student.password);
    if (!isMatch) {
      throw new UnauthorizedException('Email hoặc mật khẩu không đúng');
    }

    return {
      message: 'Đăng nhập thành công',
      data: this.toPublicStudent(student),
    };
  }

  async update(studentId: number, payload: UpdateStudentDto) {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new NotFoundException('Không tìm thấy học viên');
    }

    if (Object.keys(payload).length === 0) {
      throw new BadRequestException('Không có dữ liệu cập nhật');
    }

    Object.assign(student, payload);
    const savedStudent = await this.studentRepository.save(student);

    return {
      message: 'Cập nhật thông tin thành công',
      data: this.toPublicStudent(savedStudent),
    };
  }

  async changePassword(studentId: number, payload: ChangePasswordDto) {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new NotFoundException('Không tìm thấy học viên');
    }

    const isCurrentPasswordCorrect = await bcrypt.compare(
      payload.currentPassword,
      student.password,
    );

    if (!isCurrentPasswordCorrect) {
      throw new UnauthorizedException('Mật khẩu hiện tại không đúng');
    }

    if (payload.currentPassword === payload.newPassword) {
      throw new BadRequestException('Mật khẩu mới phải khác mật khẩu cũ');
    }

    student.password = await bcrypt.hash(payload.newPassword, 10);
    await this.studentRepository.save(student);

    return {
      message: 'Đổi mật khẩu thành công',
    };
  }

  async getCourseList() {
    const courses = await this.courseRepository.findAll();

    return {
      message: 'Lấy danh sách khóa học thành công',
      data: courses,
    };
  }

  async findAll() {
    const students = await this.studentRepository.findAll();

    return {
      message: 'Lấy danh sách học viên thành công',
      data: students.map((student) => this.toPublicStudent(student)),
    };
  }

  async remove(studentId: number) {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new NotFoundException('Không tìm thấy học viên');
    }

    await this.studentRepository.remove(student);

    return {
      message: 'Xóa học viên thành công',
    };
  }

  private toPublicStudent(student: Student) {
    return {
      id: student.id,
      name: student.name,
      dob: student.dob,
      email: student.email,
      sex: student.sex,
      phone: student.phone,
      create_at: student.create_at,
    };
  }
}
