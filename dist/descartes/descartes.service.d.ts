import { Repository } from 'typeorm';
import { Descarte } from './entities/descarte.entity';
import { CreateDescarteDto } from './dto/create-descarte.dto';
import { FilterDescarteDto } from './dto/filter-descarte.dto';
import { UsuariosService } from '../usuarios/usuarios.service';
import { PontosDescarteService } from '../pontos-descarte/pontos-descarte.service';
export declare class DescartesService {
    private readonly descarteRepository;
    private readonly usuariosService;
    private readonly pontosDescarteService;
    constructor(descarteRepository: Repository<Descarte>, usuariosService: UsuariosService, pontosDescarteService: PontosDescarteService);
    create(createDescarteDto: CreateDescarteDto): Promise<Descarte>;
    findAll(filters?: FilterDescarteDto): Promise<Descarte[]>;
    findOne(id: number): Promise<Descarte>;
}
