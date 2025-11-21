import { DescartesService } from './descartes.service';
import { CreateDescarteDto } from './dto/create-descarte.dto';
import { FilterDescarteDto } from './dto/filter-descarte.dto';
import { Descarte } from './entities/descarte.entity';
export declare class DescartesController {
    private readonly descartesService;
    constructor(descartesService: DescartesService);
    create(createDescarteDto: CreateDescarteDto): Promise<Descarte>;
    findAll(filters: FilterDescarteDto): Promise<Descarte[]>;
    findOne(id: number): Promise<Descarte>;
}
