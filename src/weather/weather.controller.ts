import { Controller, Get, Query, Delete, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam } from '@nestjs/swagger';
import { WeatherService } from './weather.service';
import { WeatherModifierService } from './weather-modifier.service';
import { PokemonType } from '../pokemon/schemas/pokemon.schema';

@ApiTags('Weather')
@Controller('weather')
export class WeatherController {
  constructor(
    private readonly weatherService: WeatherService,
    private readonly weatherModifierService: WeatherModifierService,
  ) {}

  @Get()
  @ApiOperation({ summary: "Récupérer la météo d'une ville (avec cache Redis)" })
  @ApiQuery({ name: 'city', description: 'Nom de la ville', example: 'Paris' })
  @ApiResponse({ status: 200, description: 'Données météo de la ville' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  getWeather(@Query('city') city: string) {
    return this.weatherService.getWeather(city);
  }

  @Get('coordinates')
  @ApiOperation({ summary: "Récupérer les coordonnées d'une ville via géocodage" })
  @ApiQuery({ name: 'city', description: 'Nom de la ville', example: 'Paris' })
  @ApiResponse({ status: 200, description: 'Coordonnées de la ville' })
  @ApiResponse({ status: 404, description: 'Ville non trouvée' })
  getCoordinates(@Query('city') city: string) {
    return this.weatherService.getCoordinates(city);
  }

  @Delete('cache')
  @ApiOperation({ summary: 'Vider tout le cache météo' })
  @ApiResponse({ status: 200, description: 'Cache vidé avec succès' })
  clearAllCache() {
    return this.weatherService.clearCache();
  }

  @Delete('cache/:city')
  @ApiOperation({ summary: 'Vider le cache météo pour une ville spécifique' })
  @ApiParam({ name: 'city', description: 'Nom de la ville' })
  @ApiResponse({ status: 200, description: 'Cache de la ville vidé avec succès' })
  clearCityCache(@Param('city') city: string) {
    return this.weatherService.clearCache(city);
  }

  @Get('modifiers/:type')
  @ApiOperation({ summary: 'Récupérer tous les modificateurs météo pour un type de Pokémon' })
  @ApiParam({ name: 'type', description: 'Type de Pokémon', enum: PokemonType })
  @ApiResponse({ status: 200, description: 'Modificateurs météo pour le type' })
  getModifiersForType(@Param('type') type: PokemonType) {
    return {
      type,
      modifiers: this.weatherModifierService.getModifiersForType(type),
      supportedConditions: this.weatherModifierService.getSupportedWeatherConditions(),
    };
  }

  @Get('conditions')
  @ApiOperation({ summary: 'Récupérer toutes les conditions météo supportées' })
  @ApiResponse({ status: 200, description: 'Liste des conditions météo supportées' })
  getSupportedConditions() {
    return {
      conditions: this.weatherModifierService.getSupportedWeatherConditions(),
    };
  }
}
