import { TipoResiduo } from '../entities/descarte.entity';
export declare class CreateDescarteDto {
    usuarioId: number;
    pontoDescarteId: number;
    tipoResiduo: TipoResiduo;
    data: string;
    observacao?: string;
}
