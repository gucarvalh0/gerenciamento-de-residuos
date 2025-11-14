import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PontoDescarte } from './entities/ponto-descarte.entity';
import { CreatePontoDescarteDto } from './dto/create-ponto-descarte.dto';

@Injectable()
export class PontosDescarteService {
  constructor(
    @InjectRepository(PontoDescarte)
    private readonly pontoDescarteRepository: Repository<PontoDescarte>,
  ) {}

  async create(createPontoDescarteDto: CreatePontoDescarteDto): Promise<PontoDescarte> {
    const ponto = this.pontoDescarteRepository.create(createPontoDescarteDto);
    return await this.pontoDescarteRepository.save(ponto);
  }

  async findAll(): Promise<PontoDescarte[]> {
    return await this.pontoDescarteRepository.find({
      order: { criadoEm: 'DESC' },
    });
  }

  async findOne(id: number): Promise<PontoDescarte> {
    const ponto = await this.pontoDescarteRepository.findOne({ where: { id } });
    if (!ponto) {
      throw new NotFoundException(`Ponto de descarte com ID ${id} não encontrado`);
    }
    return ponto;
  }
}
