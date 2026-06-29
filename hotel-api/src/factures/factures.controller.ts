import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Res,
} from '@nestjs/common';

import { FacturesService } from './factures.service';
import { CreateFactureDto } from './dto/create-facture.dto';
import type { Response } from 'express';

@Controller('factures')
export class FacturesController {
  constructor(private readonly service: FacturesService) { }

  @Post()
  create(@Body() dto: CreateFactureDto) {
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

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Get(':id/pdf')
  pdf(
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    return this.service.generatePdf(
      +id,
      res,
    );
  }
}