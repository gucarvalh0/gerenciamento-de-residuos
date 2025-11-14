import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { PontosDescarteService } from './pontos-descarte.service';
import { CreatePontoDescarteDto } from './dto/create-ponto-descarte.dto';
import { PontoDescarte } from './entities/ponto-descarte.entity';

@Controller('pontos-descarte')
export class PontosDescarteController {
  constructor(private readonly pontosDescarteService: PontosDescarteService) {}

  @Post()
  async create(@Body() createPontoDescarteDto: CreatePontoDescarteDto): Promise<PontoDescarte> {
    return await this.pontosDescarteService.create(createPontoDescarteDto);
  }

  @Get()
  async findAll(): Promise<PontoDescarte[]> {
    return await this.pontosDescarteService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<PontoDescarte> {
    return await this.pontosDescarteService.findOne(id);
  }
}
