import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { PontoDescarte } from '../../pontos-descarte/entities/ponto-descarte.entity';

export enum TipoResiduo {
  PLASTICO = 'plastico',
  PAPEL = 'papel',
  ORGANICO = 'organico',
  ELETRONICO = 'eletronico',
  VIDRO = 'vidro',
  METAL = 'metal',
}

@Entity('descartes')
export class Descarte {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Usuario, { eager: true })
  @JoinColumn({ name: 'usuarioId' })
  usuario: Usuario;

  @Column()
  usuarioId: number;

  @ManyToOne(() => PontoDescarte, { eager: true })
  @JoinColumn({ name: 'pontoDescarteId' })
  pontoDescarte: PontoDescarte;

  @Column()
  pontoDescarteId: number;

  @Column({
    type: 'text',
    enum: TipoResiduo,
  })
  tipoResiduo: TipoResiduo;

  @Column({ type: 'date' })
  data: Date;

  @Column({ nullable: true })
  observacao: string;

  @CreateDateColumn()
  criadoEm: Date;
}
