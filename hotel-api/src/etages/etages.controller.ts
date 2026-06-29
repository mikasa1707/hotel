import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

import { EtagesService } from './etages.service';
import { CreateEtageDto } from './dto/create-etage.dto';
import { UpdateEtageDto } from './dto/update-etage.dto';

@Controller('etages')
export class EtagesController {
  constructor(private readonly service: EtagesService) {}

  @Post()
  create(@Body() dto: CreateEtageDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEtageDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}