import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';

import { CommandesClientService } from './commandes-client.service';
import { CreateCommandeClientDto } from './dto/create-commande-client.dto';
import { UpdateCommandeClientDto } from './dto/update-commande-client.dto';

@Controller('commandes-client')
export class CommandesClientController {
  constructor(private readonly service: CommandesClientService) {}

  @Post()
  create(@Body() dto: CreateCommandeClientDto) {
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
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCommandeClientDto) {
    return this.service.update(id, dto);
  }

  @Patch(':id/traiter')
  traiter(@Param('id', ParseIntPipe) id: number) {
    return this.service.traiter(id);
  }

  @Patch(':id/refuser')
  refuser(@Param('id', ParseIntPipe) id: number) {
    return this.service.refuser(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}