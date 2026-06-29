import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';

@Controller('reservations')
export class ReservationsController {
  constructor(private readonly service: ReservationsService) { }

  @Post()
  create(@Body() dto: CreateReservationDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('search')
  search(@Query('dateArrivee') dateDebut: string, @Query('dateDepart') dateFin: string) {
    return this.service.search(dateDebut, dateFin);
  }

  @Get('chambres-disponibles')
  getChambresDisponibles(
    @Query('dateArrivee') dateDebut: string,
    @Query('dateDepart') dateFin: string,
  ) {
    return this.service.getChambresDisponibles(dateDebut, dateFin);
  }

  @Get('actives')
  findActives() {
    return this.service.findActives();
  }

  @Get('historique')
  findHistorique() {
    return this.service.findHistorique();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateReservationDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/annuler')
  annuler(@Param('id', ParseIntPipe) id: number) {
    return this.service.annuler(id);
  }

  @Patch(':id/terminer')
  terminer(@Param('id', ParseIntPipe) id: number) {
    return this.service.terminer(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Patch(':id/check-in')
  checkIn(@Param('id') id: string) {
    return this.service.checkIn(+id);
  }

  @Patch(':id/check-out')
  checkOut(@Param('id') id: string) {
    return this.service.checkOut(+id);
  }
}