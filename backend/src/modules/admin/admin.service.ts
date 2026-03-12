import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AdminLoginDto } from './dto/admin-login.dto';
import { AdminRepository } from './repositories/admin.repository';

@Injectable()
export class AdminService {
  constructor(private readonly adminRepository: AdminRepository) {}

  async login(payload: AdminLoginDto) {
    const admin = await this.adminRepository.findByUsername(payload.username);

    if (!admin) {
      throw new UnauthorizedException('Tên đăng nhập hoặc mật khẩu không đúng');
    }

    const isMatch = await bcrypt.compare(payload.password, admin.password);
    if (!isMatch) {
      throw new UnauthorizedException('Tên đăng nhập hoặc mật khẩu không đúng');
    }

    return {
      message: 'Đăng nhập admin thành công',
      data: {
        id: admin.id,
        username: admin.username,
      },
    };
  }
}
