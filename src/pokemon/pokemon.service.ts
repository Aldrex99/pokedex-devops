import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pokemon, PokemonDocument } from './schemas/pokemon.schema';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { WeatherService } from '../weather/weather.service';
import { WeatherModifierService } from '../weather/weather-modifier.service';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name) private pokemonModel: Model<PokemonDocument>,
    private weatherService: WeatherService,
    private weatherModifierService: WeatherModifierService,
  ) {}

  async create(createPokemonDto: CreatePokemonDto): Promise<Pokemon> {
    try {
      const createdPokemon = new this.pokemonModel(createPokemonDto);
      return await createdPokemon.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new ConflictException('Un Pokémon avec ce nom ou ce numéro existe déjà');
      }
      throw error;
    }
  }

  async findAll(): Promise<Pokemon[]> {
    return this.pokemonModel.find().exec();
  }

  async findOne(id: string): Promise<Pokemon> {
    const pokemon = await this.pokemonModel.findById(id).exec();
    if (!pokemon) {
      throw new NotFoundException(`Pokémon avec l'ID ${id} non trouvé`);
    }
    return pokemon;
  }

  async findByName(name: string): Promise<Pokemon> {
    const pokemon = await this.pokemonModel.findOne({ nomFr: name }).exec();
    if (!pokemon) {
      throw new NotFoundException(`Pokémon ${name} non trouvé`);
    }
    return pokemon;
  }

  async update(id: string, updatePokemonDto: UpdatePokemonDto): Promise<Pokemon> {
    const updatedPokemon = await this.pokemonModel
      .findByIdAndUpdate(id, updatePokemonDto, { new: true })
      .exec();
    if (!updatedPokemon) {
      throw new NotFoundException(`Pokémon avec l'ID ${id} non trouvé`);
    }
    return updatedPokemon;
  }

  async remove(id: string): Promise<void> {
    const result = await this.pokemonModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Pokémon avec l'ID ${id} non trouvé`);
    }
  }

  async getPokemonWithWeather(pokemonName: string, city: string): Promise<any> {
    // Récupérer le Pokémon
    const pokemon = await this.findByName(pokemonName);

    // Récupérer la météo (avec cache Redis)
    const weather = await this.weatherService.getWeather(city);

    // Calculer les stats modifiées selon la météo
    const modifiedStats = this.calculateModifiedStats(pokemon, weather.condition);

    return {
      pokemon: {
        nomFr: pokemon.nomFr,
        numero: pokemon.numero,
        types: pokemon.types,
      },
      city,
      weather: {
        condition: weather.condition,
        temperature: weather.temperature,
        description: weather.description,
      },
      stats: {
        base: pokemon.stats,
        modified: modifiedStats,
      },
    };
  }

  private calculateModifiedStats(pokemon: Pokemon, weatherCondition: string): any {
    const baseStats = pokemon.stats;

    // Utiliser le nouveau service de modificateurs météo
    const modifiers = this.weatherModifierService.calculateWeatherModifiers(
      pokemon.types,
      weatherCondition,
    );

    const modifiedStats = this.weatherModifierService.applyWeatherModifiers(baseStats, modifiers);

    return {
      ...modifiedStats,
      modifiers: modifiers, // Inclure les modificateurs appliqués pour information
    };
  }
}
