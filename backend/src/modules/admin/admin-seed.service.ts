import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AdminRepository } from './repositories/admin.repository';

@Injectable()
export class AdminSeedService {
  constructor(private readonly adminRepository: AdminRepository) {}

  async ensureDefaultAdmin() {
    const defaultUsername = process.env.DEFAULT_ADMIN_USERNAME ?? 'admin';
    const defaultPassword = process.env.DEFAULT_ADMIN_PASSWORD ?? 'admin123456';

    const existingAdmin =
      await this.adminRepository.findByUsername(defaultUsername);

    if (existingAdmin) {
      return;
    }

    const hashedPassword = await bcrypt.hash(defaultPassword, 10);
    const admin = this.adminRepository.create({
      username: defaultUsername,
      password: hashedPassword,
    });

    await this.adminRepository.save(admin);
  }
}
