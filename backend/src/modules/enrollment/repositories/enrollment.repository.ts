import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Enrollment, EnrollmentStatus } from '../entity/enrollment.entity';

@Injectable()
export class EnrollmentRepository {
  constructor(
    @InjectRepository(Enrollment)
    private readonly repository: Repository<Enrollment>,
  ) {}

  create(data: Partial<Enrollment>): Enrollment {
    return this.repository.create(data);
  }

  save(enrollment: Enrollment): Promise<Enrollment> {
    return this.repository.save(enrollment);
  }

  findById(id: number): Promise<Enrollment | null> {
    return this.repository.findOne({ where: { id } });
  }

  findActiveByStudentAndCourse(
    studentId: number,
    courseId: number,
  ): Promise<Enrollment | null> {
    return this.repository.findOne({
      where: {
        student_id: studentId,
        course_id: courseId,
        status: In([EnrollmentStatus.WAITING, EnrollmentStatus.CONFIRM]),
      },
    });
  }

  findStudentsByCourse(courseId: number): Promise<Enrollment[]> {
    return this.repository.find({
      where: { course_id: courseId },
      relations: { student: true },
      order: { id: 'DESC' },
    });
  }

  findCoursesByStudent(studentId: number): Promise<Enrollment[]> {
    return this.repository.find({
      where: { student_id: studentId },
      relations: { course: true },
      order: { id: 'DESC' },
    });
  }

  getTopCourses(limit = 5): Promise<Array<Record<string, unknown>>> {
    return this.repository
      .createQueryBuilder('e')
      .innerJoin('e.course', 'c')
      .select('c.id', 'courseId')
      .addSelect('c.name', 'courseName')
      .addSelect('COUNT(e.id)', 'studentCount')
      .where('e.status IN (:...statuses)', {
        statuses: [EnrollmentStatus.WAITING, EnrollmentStatus.CONFIRM],
      })
      .groupBy('c.id')
      .addGroupBy('c.name')
      .orderBy('studentCount', 'DESC')
      .limit(limit)
      .getRawMany();
  }

  getCoursesWithMoreThanStudentCount(
    minStudentCount: number,
  ): Promise<Array<Record<string, unknown>>> {
    return this.repository
      .createQueryBuilder('e')
      .innerJoin('e.course', 'c')
      .select('c.id', 'courseId')
      .addSelect('c.name', 'courseName')
      .addSelect('COUNT(e.id)', 'studentCount')
      .where('e.status IN (:...statuses)', {
        statuses: [EnrollmentStatus.WAITING, EnrollmentStatus.CONFIRM],
      })
      .groupBy('c.id')
      .addGroupBy('c.name')
      .having('COUNT(e.id) > :minStudentCount', { minStudentCount })
      .orderBy('studentCount', 'DESC')
      .getRawMany();
  }
}
