export declare enum TipoLocal {
    PUBLICO = "publico",
    PRIVADO = "privado"
}
export declare class PontoDescarte {
    id: number;
    nome: string;
    bairro: string;
    tipoLocal: TipoLocal;
    categoriaResiduos: string;
    latitude: number;
    longitude: number;
    criadoEm: Date;
    atualizadoEm: Date;
}
