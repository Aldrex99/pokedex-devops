import { IsString, IsNumber, IsArray, IsEnum, ValidateNested, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PokemonType } from '../schemas/pokemon.schema';

export class StatsDto {
  @ApiProperty({ description: 'Points de vie', example: 45 })
  @IsNumber()
  pv: number;

  @ApiProperty({ description: 'Attaque', example: 49 })
  @IsNumber()
  attaque: number;

  @ApiProperty({ description: 'Défense', example: 49 })
  @IsNumber()
  defense: number;

  @ApiProperty({ description: 'Attaque spéciale', example: 65 })
  @IsNumber()
  attaqueSpeciale: number;

  @ApiProperty({ description: 'Défense spéciale', example: 65 })
  @IsNumber()
  defenseSpeciale: number;

  @ApiProperty({ description: 'Vitesse', example: 45 })
  @IsNumber()
  vitesse: number;
}

export class CreatePokemonDto {
  @ApiProperty({ description: 'Nom du Pokémon en français', example: 'Bulbizarre' })
  @IsString()
  nomFr: string;

  @ApiProperty({ description: 'Numéro du Pokédex', example: 1 })
  @IsNumber()
  numero: number;

  @ApiProperty({
    description: 'Types du Pokémon',
    enum: PokemonType,
    isArray: true,
    example: [PokemonType.PLANTE, PokemonType.POISON],
  })
  @IsArray()
  @IsEnum(PokemonType, { each: true })
  types: PokemonType[];

  @ApiProperty({ description: 'Statistiques de base', type: StatsDto })
  @ValidateNested()
  @Type(() => StatsDto)
  stats: StatsDto;
}
