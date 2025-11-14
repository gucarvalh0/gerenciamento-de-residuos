import { IsOptional, IsNumber, IsEnum, IsDateString, IsString } from 'class-validator';
import { TipoResiduo } from '../entities/descarte.entity';

export class FilterDescarteDto {
  @IsOptional()
  @IsNumber()
  pontoDescarteId?: number;

  @IsOptional()
  @IsEnum(TipoResiduo)
  tipoResiduo?: TipoResiduo;

  @IsOptional()
  @IsDateString()
  dataInicio?: string;

  @IsOptional()
  @IsDateString()
  dataFim?: string;

  @IsOptional()
  @IsString()
  nomeUsuario?: string;
}
