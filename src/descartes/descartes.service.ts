import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Descarte } from './entities/descarte.entity';
import { CreateDescarteDto } from './dto/create-descarte.dto';
import { FilterDescarteDto } from './dto/filter-descarte.dto';
import { UsuariosService } from '../usuarios/usuarios.service';
import { PontosDescarteService } from '../pontos-descarte/pontos-descarte.service';

@Injectable()
export class DescartesService {
  constructor(
    @InjectRepository(Descarte)
    private readonly descarteRepository: Repository<Descarte>,
    private readonly usuariosService: UsuariosService,
    private readonly pontosDescarteService: PontosDescarteService,
  ) {}

  async create(createDescarteDto: CreateDescarteDto): Promise<Descarte> {
    await this.usuariosService.findOne(createDescarteDto.usuarioId);
    await this.pontosDescarteService.findOne(createDescarteDto.pontoDescarteId);

    const descarte = this.descarteRepository.create({
      ...createDescarteDto,
      data: new Date(createDescarteDto.data),
    });

    return await this.descarteRepository.save(descarte);
  }

  async findAll(filters?: FilterDescarteDto): Promise<Descarte[]> {
    const queryBuilder = this.descarteRepository
      .createQueryBuilder('descarte')
      .leftJoinAndSelect('descarte.usuario', 'usuario')
      .leftJoinAndSelect('descarte.pontoDescarte', 'pontoDescarte');

    if (filters?.pontoDescarteId) {
      queryBuilder.andWhere('descarte.pontoDescarteId = :pontoDescarteId', {
        pontoDescarteId: filters.pontoDescarteId,
      });
    }

    if (filters?.tipoResiduo) {
      queryBuilder.andWhere('descarte.tipoResiduo = :tipoResiduo', {
        tipoResiduo: filters.tipoResiduo,
      });
    }

    if (filters?.dataInicio && filters?.dataFim) {
      queryBuilder.andWhere('descarte.data BETWEEN :dataInicio AND :dataFim', {
        dataInicio: filters.dataInicio,
        dataFim: filters.dataFim,
      });
    } else if (filters?.dataInicio) {
      queryBuilder.andWhere('descarte.data >= :dataInicio', {
        dataInicio: filters.dataInicio,
      });
    } else if (filters?.dataFim) {
      queryBuilder.andWhere('descarte.data <= :dataFim', {
        dataFim: filters.dataFim,
      });
    }

    if (filters?.nomeUsuario) {
      queryBuilder.andWhere('usuario.nome LIKE :nomeUsuario', {
        nomeUsuario: `%${filters.nomeUsuario}%`,
      });
    }

    return await queryBuilder.orderBy('descarte.data', 'DESC').getMany();
  }

  async findOne(id: number): Promise<Descarte> {
    const descarte = await this.descarteRepository.findOne({
      where: { id },
      relations: ['usuario', 'pontoDescarte'],
    });
    
    if (!descarte) {
      throw new NotFoundException(`Descarte com ID ${id} não encontrado`);
    }
    
    return descarte;
  }
}
