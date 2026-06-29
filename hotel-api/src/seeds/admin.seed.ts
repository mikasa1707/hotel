import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../users/entities/user.entity';

@Injectable()
export class AdminSeed implements OnApplicationBootstrap {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async onApplicationBootstrap() {
    const adminEmail = 'admin@hotel.com';

    const adminExists = await this.userRepo.findOne({
      where: { email: adminEmail },
    });

    if (adminExists) {
      console.log('👤 Admin déjà existant');
      return;
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admin = this.userRepo.create({
      nom: 'Admin',
      prenom: 'System',
      email: adminEmail,
      password: hashedPassword,
      role: UserRole.ADMIN,
      actif: true,
    });

    await this.userRepo.save(admin);

    console.log('🌱 Admin créé automatiquement');
  }
}