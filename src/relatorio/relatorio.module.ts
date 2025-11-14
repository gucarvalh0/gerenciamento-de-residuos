import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RelatorioController } from './relatorio.controller';
import { RelatorioService } from './relatorio.service';
import { Descarte } from '../descartes/entities/descarte.entity';
import { PontoDescarte } from '../pontos-descarte/entities/ponto-descarte.entity';
import { Usuario } from '../usuarios/entities/usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Descarte, PontoDescarte, Usuario])],
  controllers: [RelatorioController],
  providers: [RelatorioService],
})
export class RelatorioModule {}
