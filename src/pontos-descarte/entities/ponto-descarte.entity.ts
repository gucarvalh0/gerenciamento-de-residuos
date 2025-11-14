import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export enum TipoLocal {
  PUBLICO = 'publico',
  PRIVADO = 'privado',
}

@Entity('pontos_descarte')
export class PontoDescarte {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nome: string;

  @Column()
  bairro: string;

  @Column({
    type: 'text',
    enum: TipoLocal,
  })
  tipoLocal: TipoLocal;

  @Column()
  categoriaResiduos: string;

  @Column('decimal', { precision: 10, scale: 7 })
  latitude: number;

  @Column('decimal', { precision: 10, scale: 7 })
  longitude: number;

  @CreateDateColumn()
  criadoEm: Date;

  @UpdateDateColumn()
  atualizadoEm: Date;
}
