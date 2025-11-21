import { TipoResiduo } from '../entities/descarte.entity';
export declare class FilterDescarteDto {
    pontoDescarteId?: number;
    tipoResiduo?: TipoResiduo;
    dataInicio?: string;
    dataFim?: string;
    nomeUsuario?: string;
}
