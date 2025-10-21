import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type PokemonDocument = Pokemon & Document;

export enum PokemonType {
  NORMAL = 'normal',
  FEU = 'feu',
  EAU = 'eau',
  PLANTE = 'plante',
  ELECTRIQUE = 'electrique',
  GLACE = 'glace',
  COMBAT = 'combat',
  POISON = 'poison',
  SOL = 'sol',
  VOL = 'vol',
  PSY = 'psy',
  INSECTE = 'insecte',
  ROCHE = 'roche',
  SPECTRE = 'spectre',
  DRAGON = 'dragon',
  TENEBRES = 'tenebres',
  ACIER = 'acier',
  FEE = 'fee',
}

export enum WeatherCondition {
  CLEAR = 'Clear',
  RAIN = 'Rain',
  SNOW = 'Snow',
  CLOUDS = 'Clouds',
  DRIZZLE = 'Drizzle',
  THUNDERSTORM = 'Thunderstorm',
  MIST = 'Mist',
  FOG = 'Fog',
}

export class Stats {
  @ApiProperty({ description: 'Points de vie', example: 45 })
  @Prop({ required: true })
  pv: number;

  @ApiProperty({ description: 'Attaque', example: 49 })
  @Prop({ required: true })
  attaque: number;

  @ApiProperty({ description: 'Défense', example: 49 })
  @Prop({ required: true })
  defense: number;

  @ApiProperty({ description: 'Attaque spéciale', example: 65 })
  @Prop({ required: true })
  attaqueSpeciale: number;

  @ApiProperty({ description: 'Défense spéciale', example: 65 })
  @Prop({ required: true })
  defenseSpeciale: number;

  @ApiProperty({ description: 'Vitesse', example: 45 })
  @Prop({ required: true })
  vitesse: number;
}

export class WeatherEffect {
  @ApiProperty({ description: 'Type de météo', example: 'Rain' })
  @Prop({ required: true })
  weatherCondition: string;

  @ApiProperty({ description: "Modificateur d'attaque", example: -10 })
  @Prop({ default: 0 })
  attaqueModifier: number;

  @ApiProperty({ description: 'Modificateur de défense', example: 5 })
  @Prop({ default: 0 })
  defenseModifier: number;

  @ApiProperty({ description: "Modificateur d'attaque spéciale", example: 0 })
  @Prop({ default: 0 })
  attaqueSpecialeModifier: number;

  @ApiProperty({ description: 'Modificateur de défense spéciale', example: 0 })
  @Prop({ default: 0 })
  defenseSpecialeModifier: number;

  @ApiProperty({ description: 'Modificateur de vitesse', example: -5 })
  @Prop({ default: 0 })
  vitesseModifier: number;
}

@Schema({ timestamps: true })
export class Pokemon {
  @ApiProperty({ description: 'Nom du Pokémon en français', example: 'Bulbizarre' })
  @Prop({ required: true, unique: true })
  nomFr: string;

  @ApiProperty({ description: 'Numéro du Pokédex', example: 1 })
  @Prop({ required: true, unique: true })
  numero: number;

  @ApiProperty({ description: 'Types du Pokémon', enum: PokemonType, isArray: true })
  @Prop({ required: true, type: [String], enum: Object.values(PokemonType) })
  types: PokemonType[];

  @ApiProperty({ description: 'Statistiques de base', type: Stats })
  @Prop({
    required: true,
    type: {
      pv: { type: Number, required: true },
      attaque: { type: Number, required: true },
      defense: { type: Number, required: true },
      attaqueSpeciale: { type: Number, required: true },
      defenseSpeciale: { type: Number, required: true },
      vitesse: { type: Number, required: true },
    },
    _id: false,
  })
  stats: Stats;
}

export const PokemonSchema = SchemaFactory.createForClass(Pokemon);
