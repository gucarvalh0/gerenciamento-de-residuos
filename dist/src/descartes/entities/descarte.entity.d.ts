import { Usuario } from '../../usuarios/entities/usuario.entity';
import { PontoDescarte } from '../../pontos-descarte/entities/ponto-descarte.entity';
export declare enum TipoResiduo {
    PLASTICO = "plastico",
    PAPEL = "papel",
    ORGANICO = "organico",
    ELETRONICO = "eletronico",
    VIDRO = "vidro",
    METAL = "metal"
}
export declare class Descarte {
    id: number;
    usuario: Usuario;
    usuarioId: number;
    pontoDescarte: PontoDescarte;
    pontoDescarteId: number;
    tipoResiduo: TipoResiduo;
    data: Date;
    observacao: string;
    criadoEm: Date;
}
