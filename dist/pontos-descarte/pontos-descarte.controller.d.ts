import { PontosDescarteService } from './pontos-descarte.service';
import { CreatePontoDescarteDto } from './dto/create-ponto-descarte.dto';
import { PontoDescarte } from './entities/ponto-descarte.entity';
export declare class PontosDescarteController {
    private readonly pontosDescarteService;
    constructor(pontosDescarteService: PontosDescarteService);
    create(createPontoDescarteDto: CreatePontoDescarteDto): Promise<PontoDescarte>;
    findAll(): Promise<PontoDescarte[]>;
    findOne(id: number): Promise<PontoDescarte>;
}
