import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from '../entity/admin.entity';

@Injectable()
export class AdminRepository {
  constructor(
    @InjectRepository(Admin)
    private readonly repository: Repository<Admin>,
  ) {}

  create(data: Partial<Admin>): Admin {
    return this.repository.create(data);
  }

  save(admin: Admin): Promise<Admin> {
    return this.repository.save(admin);
  }

  findByUsername(username: string): Promise<Admin | null> {
    return this.repository.findOne({ where: { username } });
  }
}
