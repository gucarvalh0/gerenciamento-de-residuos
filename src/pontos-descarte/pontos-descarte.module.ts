import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PontosDescarteController } from './pontos-descarte.controller';
import { PontosDescarteService } from './pontos-descarte.service';
import { PontoDescarte } from './entities/ponto-descarte.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PontoDescarte])],
  controllers: [PontosDescarteController],
  providers: [PontosDescarteService],
  exports: [PontosDescarteService],
})
export class PontosDescarteModule {}
