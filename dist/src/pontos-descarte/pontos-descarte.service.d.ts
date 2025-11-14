import { Repository } from 'typeorm';
import { PontoDescarte } from './entities/ponto-descarte.entity';
import { CreatePontoDescarteDto } from './dto/create-ponto-descarte.dto';
export declare class PontosDescarteService {
    private readonly pontoDescarteRepository;
    constructor(pontoDescarteRepository: Repository<PontoDescarte>);
    create(createPontoDescarteDto: CreatePontoDescarteDto): Promise<PontoDescarte>;
    findAll(): Promise<PontoDescarte[]>;
    findOne(id: number): Promise<PontoDescarte>;
}
