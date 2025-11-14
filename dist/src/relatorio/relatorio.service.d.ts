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
export declare class RelatorioService {
    private readonly descarteRepository;
    private readonly pontoDescarteRepository;
    private readonly usuarioRepository;
    constructor(descarteRepository: Repository<Descarte>, pontoDescarteRepository: Repository<PontoDescarte>, usuarioRepository: Repository<Usuario>);
    getRelatorio(): Promise<RelatorioData>;
}
