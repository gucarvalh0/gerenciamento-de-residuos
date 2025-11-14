import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { PontosDescarteService } from '../src/pontos-descarte/pontos-descarte.service';
import { UsuariosService } from '../src/usuarios/usuarios.service';
import { DescartesService } from '../src/descartes/descartes.service';
import { TipoLocal } from '../src/pontos-descarte/entities/ponto-descarte.entity';
import { TipoResiduo } from '../src/descartes/entities/descarte.entity';

async function seed() {
  const app = await NestFactory.create(AppModule);

  const pontosService = app.get(PontosDescarteService);
  const usuariosService = app.get(UsuariosService);
  const descartesService = app.get(DescartesService);

  console.log('Iniciando seed do banco de dados...');

  try {
    console.log('Criando pontos de descarte...');
    const ponto1 = await pontosService.create({
      nome: 'Ecoponto Centro',
      bairro: 'Centro',
      tipoLocal: TipoLocal.PUBLICO,
      categoriaResiduos: 'Plástico, Papel, Vidro',
      latitude: -23.5505,
      longitude: -46.6333,
    });

    const ponto2 = await pontosService.create({
      nome: 'Ponto Verde Sul',
      bairro: 'Vila Mariana',
      tipoLocal: TipoLocal.PUBLICO,
      categoriaResiduos: 'Eletrônicos, Pilhas',
      latitude: -23.5880,
      longitude: -46.6389,
    });

    const ponto3 = await pontosService.create({
      nome: 'Coleta Seletiva Oeste',
      bairro: 'Pinheiros',
      tipoLocal: TipoLocal.PRIVADO,
      categoriaResiduos: 'Metal, Vidro, Papel',
      latitude: -23.5616,
      longitude: -46.6819,
    });

    console.log(`Criados ${3} pontos de descarte`);

    console.log('Criando usuarios...');
    const usuario1 = await usuariosService.create({
      nome: 'João Silva',
      email: 'joao.silva@example.com',
    });

    const usuario2 = await usuariosService.create({
      nome: 'Maria Santos',
      email: 'maria.santos@example.com',
    });

    const usuario3 = await usuariosService.create({
      nome: 'Pedro Oliveira',
      email: 'pedro.oliveira@example.com',
    });

    console.log(`Criados ${3} usuarios`);

    console.log('Criando registros de descarte...');
    
    const hoje = new Date();
    const ontem = new Date(hoje);
    ontem.setDate(ontem.getDate() - 1);
    const semanaPassada = new Date(hoje);
    semanaPassada.setDate(semanaPassada.getDate() - 7);

    await descartesService.create({
      usuarioId: usuario1.id,
      pontoDescarteId: ponto1.id,
      tipoResiduo: TipoResiduo.PLASTICO,
      data: hoje.toISOString().split('T')[0],
      observacao: 'Garrafas PET',
    });

    await descartesService.create({
      usuarioId: usuario1.id,
      pontoDescarteId: ponto1.id,
      tipoResiduo: TipoResiduo.PAPEL,
      data: ontem.toISOString().split('T')[0],
      observacao: 'Jornais e revistas',
    });

    await descartesService.create({
      usuarioId: usuario2.id,
      pontoDescarteId: ponto2.id,
      tipoResiduo: TipoResiduo.ELETRONICO,
      data: hoje.toISOString().split('T')[0],
      observacao: 'Celular antigo',
    });

    await descartesService.create({
      usuarioId: usuario2.id,
      pontoDescarteId: ponto1.id,
      tipoResiduo: TipoResiduo.VIDRO,
      data: semanaPassada.toISOString().split('T')[0],
      observacao: 'Garrafas de vidro',
    });

    await descartesService.create({
      usuarioId: usuario3.id,
      pontoDescarteId: ponto3.id,
      tipoResiduo: TipoResiduo.METAL,
      data: hoje.toISOString().split('T')[0],
      observacao: 'Latas de alumínio',
    });

    await descartesService.create({
      usuarioId: usuario3.id,
      pontoDescarteId: ponto2.id,
      tipoResiduo: TipoResiduo.PLASTICO,
      data: ontem.toISOString().split('T')[0],
      observacao: 'Embalagens plásticas',
    });

    await descartesService.create({
      usuarioId: usuario1.id,
      pontoDescarteId: ponto3.id,
      tipoResiduo: TipoResiduo.PAPEL,
      data: semanaPassada.toISOString().split('T')[0],
      observacao: 'Papelão',
    });

    await descartesService.create({
      usuarioId: usuario2.id,
      pontoDescarteId: ponto3.id,
      tipoResiduo: TipoResiduo.ORGANICO,
      data: hoje.toISOString().split('T')[0],
      observacao: 'Restos de alimentos',
    });

    console.log(`Criados ${8} registros de descarte`);

    console.log('Seed concluido com sucesso!');
    console.log('Voce pode acessar o relatorio em: http://localhost:3000/relatorio');
    
  } catch (error) {
    console.error('Erro ao executar seed:', error);
  }

  await app.close();
}

seed();
