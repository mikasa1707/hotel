import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';

import { StockMaterielService } from './stock-materiel.service';
import { CreateMaterielDto } from './dto/create-materiel.dto';
import { UpdateMaterielDto } from './dto/update-materiel.dto';

@Controller('stock-materiel')
export class StockMaterielController {
  constructor(private readonly service: StockMaterielService) {}

  @Post()
  create(@Body() dto: CreateMaterielDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('stock-bas')
  stockBas() {
    return this.service.stockBas();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMaterielDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/ajouter')
  ajouterStock(
    @Param('id', ParseIntPipe) id: number,
    @Body('quantite', ParseIntPipe) quantite: number,
  ) {
    return this.service.ajouterStock(id, quantite);
  }

  @Patch(':id/retirer')
  retirerStock(
    @Param('id', ParseIntPipe) id: number,
    @Body('quantite', ParseIntPipe) quantite: number,
  ) {
    return this.service.retirerStock(id, quantite);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}