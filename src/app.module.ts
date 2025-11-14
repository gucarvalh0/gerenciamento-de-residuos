import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PontosDescarteModule } from './pontos-descarte/pontos-descarte.module';
import { UsuariosModule } from './usuarios/usuarios.module';
import { DescartesModule } from './descartes/descartes.module';
import { RelatorioModule } from './relatorio/relatorio.module';
import { PontoDescarte } from './pontos-descarte/entities/ponto-descarte.entity';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Descarte } from './descartes/entities/descarte.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DATABASE_NAME || 'waste_disposal.db',
      entities: [PontoDescarte, Usuario, Descarte],
      synchronize: true,
      logging: false,
    }),
    PontosDescarteModule,
    UsuariosModule,
    DescartesModule,
    RelatorioModule,
  ],
})
export class AppModule {}
