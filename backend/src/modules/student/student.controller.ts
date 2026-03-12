import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentRegisterDto } from './dto/student-register.dto';
import { StudentLoginDto } from './dto/student-login.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { ChangePasswordDto } from './dto/change-password.dto';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get()
  findAll() {
    return this.studentService.findAll();
  }

  @Post('register')
  register(@Body() payload: StudentRegisterDto) {
    return this.studentService.register(payload);
  }

  @Post('login')
  login(@Body() payload: StudentLoginDto) {
    return this.studentService.login(payload);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateStudentDto,
  ) {
    return this.studentService.update(id, payload);
  }

  @Patch(':id/change-password')
  changePassword(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: ChangePasswordDto,
  ) {
    return this.studentService.changePassword(id, payload);
  }

  @Get('courses')
  getCourses() {
    return this.studentService.getCourseList();
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentService.remove(id);
  }
}
