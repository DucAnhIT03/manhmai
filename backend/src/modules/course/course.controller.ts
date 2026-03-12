import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { SearchCourseDto } from './dto/search-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  create(@Body() payload: CreateCourseDto) {
    return this.courseService.create(payload);
  }

  @Get()
  findAll() {
    return this.courseService.findAll();
  }

  @Get('search')
  search(@Query() payload: SearchCourseDto) {
    return this.courseService.search(payload);
  }

  @Get('statistics/overview')
  getOverviewStatistics() {
    return this.courseService.overviewStatistics();
  }

  @Get('statistics/over-10-students')
  getCoursesMoreThanTenStudents() {
    return this.courseService.coursesMoreThanTenStudents();
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateCourseDto,
  ) {
    return this.courseService.update(id, payload);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.courseService.remove(id);
  }
}
