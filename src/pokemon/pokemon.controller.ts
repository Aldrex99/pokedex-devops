import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { PokemonService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';

@ApiTags('Pokemon')
@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un nouveau Pokémon' })
  @ApiResponse({ status: 201, description: 'Le Pokémon a été créé avec succès' })
  @ApiResponse({ status: 409, description: 'Un Pokémon avec ce nom ou numéro existe déjà' })
  create(@Body() createPokemonDto: CreatePokemonDto) {
    return this.pokemonService.create(createPokemonDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les Pokémon' })
  @ApiResponse({ status: 200, description: 'Liste de tous les Pokémon' })
  findAll() {
    return this.pokemonService.findAll();
  }

  @Get('weather')
  @ApiOperation({ summary: 'Récupérer un Pokémon avec les stats modifiées selon la météo' })
  @ApiQuery({ name: 'pokemon', description: 'Nom du Pokémon', example: 'Bulbizarre' })
  @ApiQuery({ name: 'city', description: 'Nom de la ville', example: 'Paris' })
  @ApiResponse({ status: 200, description: 'Pokémon avec stats modifiées par la météo' })
  @ApiResponse({ status: 404, description: 'Pokémon ou ville non trouvé' })
  getPokemonWithWeather(@Query('pokemon') pokemon: string, @Query('city') city: string) {
    return this.pokemonService.getPokemonWithWeather(pokemon, city);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un Pokémon par son ID' })
  @ApiParam({ name: 'id', description: 'ID du Pokémon' })
  @ApiResponse({ status: 200, description: 'Le Pokémon trouvé' })
  @ApiResponse({ status: 404, description: 'Pokémon non trouvé' })
  findOne(@Param('id') id: string) {
    return this.pokemonService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un Pokémon' })
  @ApiParam({ name: 'id', description: 'ID du Pokémon' })
  @ApiResponse({ status: 200, description: 'Le Pokémon a été mis à jour' })
  @ApiResponse({ status: 404, description: 'Pokémon non trouvé' })
  update(@Param('id') id: string, @Body() updatePokemonDto: UpdatePokemonDto) {
    return this.pokemonService.update(id, updatePokemonDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer un Pokémon' })
  @ApiParam({ name: 'id', description: 'ID du Pokémon' })
  @ApiResponse({ status: 204, description: 'Le Pokémon a été supprimé' })
  @ApiResponse({ status: 404, description: 'Pokémon non trouvé' })
  remove(@Param('id') id: string) {
    return this.pokemonService.remove(id);
  }
}
