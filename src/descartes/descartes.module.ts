import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DescartesController } from './descartes.controller';
import { DescartesService } from './descartes.service';
import { Descarte } from './entities/descarte.entity';
import { UsuariosModule } from '../usuarios/usuarios.module';
import { PontosDescarteModule } from '../pontos-descarte/pontos-descarte.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Descarte]),
    UsuariosModule,
    PontosDescarteModule,
  ],
  controllers: [DescartesController],
  providers: [DescartesService],
  exports: [DescartesService],
})
export class DescartesModule {}
