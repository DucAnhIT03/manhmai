import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import mysql from 'mysql2/promise';
import { AppModule } from './app.module';
import { AdminSeedService } from './modules/admin/admin-seed.service';

async function ensureDatabaseExists() {
  const host = process.env.DB_HOST ?? 'localhost';
  const port = Number(process.env.DB_PORT ?? 3306);
  const user = process.env.DB_USERNAME ?? 'root';
  const password = process.env.DB_PASSWORD ?? '';
  const database = process.env.DB_NAME ?? 'manhmai';

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
  });

  const escapedDatabaseName = database.replace(/`/g, '``');
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${escapedDatabaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );

  await connection.end();
}

async function bootstrap() {
  await ensureDatabaseExists();

  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: false,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  const adminSeedService = app.get(AdminSeedService);
  await adminSeedService.ensureDefaultAdmin();

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
