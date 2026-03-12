import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from '../entity/student.entity';

@Injectable()
export class StudentRepository {
  constructor(
    @InjectRepository(Student)
    private readonly repository: Repository<Student>,
  ) {}

  create(data: Partial<Student>): Student {
    return this.repository.create(data);
  }

  save(student: Student): Promise<Student> {
    return this.repository.save(student);
  }

  findByEmail(email: string): Promise<Student | null> {
    return this.repository.findOne({ where: { email } });
  }

  findById(id: number): Promise<Student | null> {
    return this.repository.findOne({ where: { id } });
  }

  findAll(): Promise<Student[]> {
    return this.repository.find({ order: { id: 'DESC' } });
  }

  remove(student: Student): Promise<Student> {
    return this.repository.remove(student);
  }

  countAll(): Promise<number> {
    return this.repository.count();
  }
}
