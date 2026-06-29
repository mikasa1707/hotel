import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Personnel } from './entities/personnel.entity';
import { CreatePersonnelDto } from './dto/create-personnel.dto';
import { UpdatePersonnelDto } from './dto/update-personnel.dto';

@Injectable()
export class PersonnelService {
  constructor(
    @InjectRepository(Personnel)
    private readonly repo: Repository<Personnel>,
  ) { }

  create(dto: CreatePersonnelDto) {
    return this.repo.save(this.repo.create(dto));
  }

  findAll() {
    return this.repo.find({ order: { id: 'DESC' } });
  }

  async findOne(id: number) {
    const personnel = await this.repo.findOne({ where: { id } });
    if (!personnel) throw new NotFoundException('Personnel introuvable');
    return personnel;
  }

  async update(id: number, dto: UpdatePersonnelDto) {
    const personnel = await this.findOne(id);
    Object.assign(personnel, dto);
    return this.repo.save(personnel);
  }

  async remove(id: number) {
    const personnel = await this.findOne(id);
    await this.repo.remove(personnel);
    return { message: 'Personnel supprimé avec succès' };
  }

  async stats() {
    const total =
      await this.repo.count();

    const actifs =
      await this.repo.count({
        where: {
          actif: true,
        },
      });

    const masseSalariale =
      await this.repo
        .createQueryBuilder('p')
        .select(
          'COALESCE(SUM(p.salaire),0)',
          'total',
        )
        .getRawOne();

    return {
      total,
      actifs,
      masseSalariale:
        masseSalariale.total,
    };
  }
}