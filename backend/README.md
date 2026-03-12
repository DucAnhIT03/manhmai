# Training Management API (NestJS)

Backend REST API cho hệ thống Quan ly dao tao, su dung:

- NestJS + TypeScript
- MySQL
- TypeORM
- class-validator
- bcrypt (ma hoa mat khau)

## 1. Cai dat

```bash
npm install
```

## 2. Cau hinh moi truong

Tao file .env tu .env.example:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=training_management
DB_SYNCHRONIZE=true
```

## 3. Chay du an

```bash
npm run start:dev
```

Mac dinh API chay o: http://localhost:3000

## 4. Cau truc module

src/modules/

- admin
- student
- course
- enrollment

Moi module gom:

- controller
- service
- entity
- dto
- repositories

## 5. API Endpoints

### Admin

- POST /admin/login

### Student

- POST /students/register
- POST /students/login
- PATCH /students/:id
- PATCH /students/:id/change-password
- GET /students/courses

### Course

- POST /courses
- PATCH /courses/:id
- DELETE /courses/:id
- GET /courses
- GET /courses/search?name=...

### Enrollment

- POST /enrollments/register
- PATCH /enrollments/cancel
- GET /enrollments/course/:courseId/students
- GET /enrollments/student/:studentId/courses

### Statistics

- GET /courses/statistics/overview
  - tong so khoa hoc
  - tong so hoc vien
  - top 5 khoa hoc nhieu hoc vien nhat
- GET /courses/statistics/over-10-students
  - danh sach khoa hoc co hon 10 hoc vien

## 6. Ghi chu

- Tat ca API tra ve JSON.
- Validation duoc bat global bang ValidationPipe.
- Exception duoc xu ly bang cac HTTP exception cua NestJS.
- TypeORM relation da duoc thiet lap giua Student - Enrollment - Course.
