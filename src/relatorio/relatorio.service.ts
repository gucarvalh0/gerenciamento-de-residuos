import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Descarte } from '../descartes/entities/descarte.entity';
import { PontoDescarte } from '../pontos-descarte/entities/ponto-descarte.entity';
import { Usuario } from '../usuarios/entities/usuario.entity';

export interface RelatorioData {
  localComMaisRegistros: {
    nome: string;
    bairro: string;
    totalRegistros: number;
  };
  tipoResiduoMaisFrequente: {
    tipo: string;
    quantidade: number;
  };
  mediaDescartesPorDia: number;
  numeroTotalUsuarios: number;
  totalPontosDescarte: number;
  percentualCrescimento: number;
  totalDescartes: number;
  descartesPorTipo: Array<{
    tipo: string;
    quantidade: number;
  }>;
  descartesPorLocal: Array<{
    local: string;
    quantidade: number;
  }>;
}

@Injectable()
export class RelatorioService {
  constructor(
    @InjectRepository(Descarte)
    private readonly descarteRepository: Repository<Descarte>,
    @InjectRepository(PontoDescarte)
    private readonly pontoDescarteRepository: Repository<PontoDescarte>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async getRelatorio(): Promise<RelatorioData> {
    const numeroTotalUsuarios = await this.usuarioRepository.count();

    const totalPontosDescarte = await this.pontoDescarteRepository.count();

    const totalDescartes = await this.descarteRepository.count();
    const localMaisRegistros = await this.descarteRepository
      .createQueryBuilder('descarte')
      .select('pontoDescarte.nome', 'nome')
      .addSelect('pontoDescarte.bairro', 'bairro')
      .addSelect('COUNT(descarte.id)', 'totalRegistros')
      .leftJoin('descarte.pontoDescarte', 'pontoDescarte')
      .groupBy('descarte.pontoDescarteId')
      .addGroupBy('pontoDescarte.nome')
      .addGroupBy('pontoDescarte.bairro')
      .orderBy('COUNT(descarte.id)', 'DESC')
      .limit(1)
      .getRawOne();

    const tipoMaisFrequente = await this.descarteRepository
      .createQueryBuilder('descarte')
      .select('descarte.tipoResiduo', 'tipo')
      .addSelect('COUNT(descarte.id)', 'quantidade')
      .groupBy('descarte.tipoResiduo')
      .orderBy('COUNT(descarte.id)', 'DESC')
      .limit(1)
      .getRawOne();

    const trintaDiasAtras = new Date();
    trintaDiasAtras.setDate(trintaDiasAtras.getDate() - 30);

    const descartesUltimos30Dias = await this.descarteRepository
      .createQueryBuilder('descarte')
      .where('descarte.data >= :dataInicio', { dataInicio: trintaDiasAtras })
      .getCount();

    const mediaDescartesPorDia = descartesUltimos30Dias / 30;

    const sessentaDiasAtras = new Date();
    sessentaDiasAtras.setDate(sessentaDiasAtras.getDate() - 60);

    const descartesMesAnterior = await this.descarteRepository
      .createQueryBuilder('descarte')
      .where('descarte.data >= :dataInicio', { dataInicio: sessentaDiasAtras })
      .andWhere('descarte.data < :dataFim', { dataFim: trintaDiasAtras })
      .getCount();

    let percentualCrescimento = 0;
    if (descartesMesAnterior > 0) {
      percentualCrescimento = 
        ((descartesUltimos30Dias - descartesMesAnterior) / descartesMesAnterior) * 100;
    }

    const descartesPorTipo = await this.descarteRepository
      .createQueryBuilder('descarte')
      .select('descarte.tipoResiduo', 'tipo')
      .addSelect('COUNT(descarte.id)', 'quantidade')
      .groupBy('descarte.tipoResiduo')
      .orderBy('COUNT(descarte.id)', 'DESC')
      .getRawMany();

    const descartesPorLocal = await this.descarteRepository
      .createQueryBuilder('descarte')
      .select('pontoDescarte.nome', 'local')
      .addSelect('COUNT(descarte.id)', 'quantidade')
      .leftJoin('descarte.pontoDescarte', 'pontoDescarte')
      .groupBy('descarte.pontoDescarteId')
      .addGroupBy('pontoDescarte.nome')
      .orderBy('COUNT(descarte.id)', 'DESC')
      .limit(10)
      .getRawMany();

    return {
      localComMaisRegistros: {
        nome: localMaisRegistros?.nome || 'N/A',
        bairro: localMaisRegistros?.bairro || 'N/A',
        totalRegistros: parseInt(localMaisRegistros?.totalRegistros || '0'),
      },
      tipoResiduoMaisFrequente: {
        tipo: tipoMaisFrequente?.tipo || 'N/A',
        quantidade: parseInt(tipoMaisFrequente?.quantidade || '0'),
      },
      mediaDescartesPorDia: parseFloat(mediaDescartesPorDia.toFixed(2)),
      numeroTotalUsuarios,
      totalPontosDescarte,
      percentualCrescimento: parseFloat(percentualCrescimento.toFixed(2)),
      totalDescartes,
      descartesPorTipo: descartesPorTipo.map(d => ({
        tipo: d.tipo,
        quantidade: parseInt(d.quantidade),
      })),
      descartesPorLocal: descartesPorLocal.map(d => ({
        local: d.local,
        quantidade: parseInt(d.quantidade),
      })),
    };
  }
}
