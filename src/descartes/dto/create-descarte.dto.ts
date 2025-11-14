import { IsNumber, IsEnum, IsDateString, IsOptional, IsString } from 'class-validator';
import { TipoResiduo } from '../entities/descarte.entity';

export class CreateDescarteDto {
  @IsNumber()
  usuarioId: number;

  @IsNumber()
  pontoDescarteId: number;

  @IsEnum(TipoResiduo)
  tipoResiduo: TipoResiduo;

  @IsDateString()
  data: string;

  @IsOptional()
  @IsString()
  observacao?: string;
}
