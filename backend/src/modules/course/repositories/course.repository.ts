import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { Course } from '../entity/course.entity';

@Injectable()
export class CourseRepository {
  constructor(
    @InjectRepository(Course)
    private readonly repository: Repository<Course>,
  ) {}

  create(data: Partial<Course>): Course {
    return this.repository.create(data);
  }

  save(course: Course): Promise<Course> {
    return this.repository.save(course);
  }

  findById(id: number): Promise<Course | null> {
    return this.repository.findOne({ where: { id } });
  }

  remove(course: Course): Promise<Course> {
    return this.repository.remove(course);
  }

  findAll(): Promise<Course[]> {
    return this.repository.find({ order: { id: 'DESC' } });
  }

  searchByName(name: string): Promise<Course[]> {
    return this.repository.find({
      where: { name: Like(`%${name}%`) },
      order: { id: 'DESC' },
    });
  }

  countAll(): Promise<number> {
    return this.repository.count();
  }
}
