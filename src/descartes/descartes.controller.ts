import { Controller, Get, Post, Body, Param, ParseIntPipe, Query } from '@nestjs/common';
import { DescartesService } from './descartes.service';
import { CreateDescarteDto } from './dto/create-descarte.dto';
import { FilterDescarteDto } from './dto/filter-descarte.dto';
import { Descarte } from './entities/descarte.entity';

@Controller('descartes')
export class DescartesController {
  constructor(private readonly descartesService: DescartesService) {}

  @Post()
  async create(@Body() createDescarteDto: CreateDescarteDto): Promise<Descarte> {
    return await this.descartesService.create(createDescarteDto);
  }

  @Get()
  async findAll(@Query() filters: FilterDescarteDto): Promise<Descarte[]> {
    return await this.descartesService.findAll(filters);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Descarte> {
    return await this.descartesService.findOne(id);
  }
}
