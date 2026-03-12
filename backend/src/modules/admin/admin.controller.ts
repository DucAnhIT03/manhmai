import { Body, Controller, Post } from '@nestjs/common';
import { AdminLoginDto } from './dto/admin-login.dto';
import { AdminService } from './admin.service';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('login')
  login(@Body() payload: AdminLoginDto) {
    return this.adminService.login(payload);
  }
}
