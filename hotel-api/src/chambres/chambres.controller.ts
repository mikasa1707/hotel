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

import { ChambresService } from './chambres.service';
import { CreateChambreDto } from './dto/create-chambre.dto';
import { UpdateChambreDto } from './dto/update-chambre.dto';

import {
  FileInterceptor,
} from '@nestjs/platform-express';

import {
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';

import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('chambres')
export class ChambresController {
  constructor(private readonly chambresService: ChambresService) { }

  @Post()
  create(@Body() dto: CreateChambreDto) {
    return this.chambresService.create(dto);
  }

  @Get()
  findAll() {
    return this.chambresService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.chambresService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateChambreDto,
  ) {
    return this.chambresService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.chambresService.remove(id);
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/chambres',
        filename: (_, file, callback) => {
          const uniqueName =
            Date.now() + '-' + Math.round(Math.random() * 1e9);

          callback(
            null,
            `${uniqueName}${extname(file.originalname)}`,
          );
        },
      }),
    }),
  )
  uploadImage(@UploadedFile() file: Express.Multer.File) {
    return {
      image: `/uploads/chambres/${file.filename}`,
    };
  }

  @Get('disponibles')
  disponibles(
    @Query('dateDebut') dateDebut: string,
    @Query('dateFin') dateFin: string,
  ) {
    return this.chambresService.disponibles(
      dateDebut,
      dateFin,
    );
  }
}