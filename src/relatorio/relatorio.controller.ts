import { Controller, Get } from '@nestjs/common';
import { RelatorioService, RelatorioData } from './relatorio.service';

@Controller('relatorio')
export class RelatorioController {
  constructor(private readonly relatorioService: RelatorioService) {}

  @Get()
  async getRelatorio(): Promise<RelatorioData> {
    return await this.relatorioService.getRelatorio();
  }
}
