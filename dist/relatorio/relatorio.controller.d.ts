import { RelatorioService, RelatorioData } from './relatorio.service';
export declare class RelatorioController {
    private readonly relatorioService;
    constructor(relatorioService: RelatorioService);
    getRelatorio(): Promise<RelatorioData>;
}
