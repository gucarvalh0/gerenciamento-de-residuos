import { IsString, IsEnum, IsNumber, IsNotEmpty, Min, Max } from 'class-validator';
import { TipoLocal } from '../entities/ponto-descarte.entity';

export class CreatePontoDescarteDto {
  @IsString()
  @IsNotEmpty()
  nome: string;

  @IsString()
  @IsNotEmpty()
  bairro: string;

  @IsEnum(TipoLocal)
  tipoLocal: TipoLocal;

  @IsString()
  @IsNotEmpty()
  categoriaResiduos: string;

  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude: number;
}
