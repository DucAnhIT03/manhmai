import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Course } from '../../course/entity/course.entity';
import { Student } from '../../student/entity/student.entity';

export enum EnrollmentStatus {
  WAITING = 'WAITING',
  DENIED = 'DENIED',
  CANCEL = 'CANCEL',
  CONFIRM = 'CONFIRM',
}

@Entity({ name: 'enrollment' })
export class Enrollment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  student_id: number;

  @Column({ type: 'int' })
  course_id: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  registered_at: Date;

  @Column({
    type: 'enum',
    enum: EnrollmentStatus,
    default: EnrollmentStatus.WAITING,
  })
  status: EnrollmentStatus;

  @ManyToOne(() => Student, (student) => student.enrollments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @ManyToOne(() => Course, (course) => course.enrollments, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'course_id' })
  course: Course;
}
