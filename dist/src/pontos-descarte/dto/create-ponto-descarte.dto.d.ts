import { TipoLocal } from '../entities/ponto-descarte.entity';
export declare class CreatePontoDescarteDto {
    nome: string;
    bairro: string;
    tipoLocal: TipoLocal;
    categoriaResiduos: string;
    latitude: number;
    longitude: number;
}
