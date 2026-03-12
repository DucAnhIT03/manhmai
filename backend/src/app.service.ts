import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo() {
    return {
      message: 'Training Management REST API is running',
      version: '1.0.0',
      endpoints: {
        admin: ['POST /admin/login'],
        students: [
          'POST /students/register',
          'POST /students/login',
          'PATCH /students/:id',
          'PATCH /students/:id/change-password',
          'GET /students/courses',
        ],
        courses: [
          'POST /courses',
          'PATCH /courses/:id',
          'DELETE /courses/:id',
          'GET /courses',
          'GET /courses/search?name=...',
        ],
        enrollments: [
          'POST /enrollments/register',
          'PATCH /enrollments/cancel',
          'GET /enrollments/course/:courseId/students',
          'GET /enrollments/student/:studentId/courses',
        ],
        statistics: [
          'GET /courses/statistics/overview',
          'GET /courses/statistics/over-10-students',
        ],
      },
    };
  }
}
