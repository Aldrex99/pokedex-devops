import { Test, TestingModule } from '@nestjs/testing';
import { PokemonService } from './pokemon.service';
import { getModelToken } from '@nestjs/mongoose';
import { Pokemon, PokemonType, WeatherCondition } from './schemas/pokemon.schema';
import { WeatherService } from '../weather/weather.service';
import { WeatherModifierService } from '../weather/weather-modifier.service';
import { NotFoundException, ConflictException } from '@nestjs/common';
import { Model } from 'mongoose';

describe('PokemonService', () => {
  let service: PokemonService;
  let model: Model<Pokemon>;
  let weatherService: WeatherService;
  let weatherModifierService: WeatherModifierService;

  const mockPokemon = {
    _id: '507f1f77bcf86cd799439011',
    nomFr: 'Dracaufeu',
    numero: 6,
    types: [PokemonType.FEU, PokemonType.VOL],
    stats: {
      pv: 78,
      attaque: 84,
      defense: 78,
      attaqueSpeciale: 109,
      defenseSpeciale: 85,
      vitesse: 100,
    },
    save: jest.fn().mockResolvedValue(this),
  };

  const mockPokemonModel = {
    new: jest.fn().mockResolvedValue(mockPokemon),
    constructor: jest.fn().mockResolvedValue(mockPokemon),
    find: jest.fn(),
    findById: jest.fn(),
    findOne: jest.fn(),
    findByIdAndUpdate: jest.fn(),
    findByIdAndDelete: jest.fn(),
    exec: jest.fn(),
    save: jest.fn(),
  };

  const mockWeatherService = {
    getWeather: jest.fn(),
  };

  const mockWeatherModifierService = {
    calculateWeatherModifiers: jest.fn(),
    applyWeatherModifiers: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PokemonService,
        {
          provide: getModelToken(Pokemon.name),
          useValue: mockPokemonModel,
        },
        {
          provide: WeatherService,
          useValue: mockWeatherService,
        },
        {
          provide: WeatherModifierService,
          useValue: mockWeatherModifierService,
        },
      ],
    }).compile();

    service = module.get<PokemonService>(PokemonService);
    model = module.get<Model<Pokemon>>(getModelToken(Pokemon.name));
    weatherService = module.get<WeatherService>(WeatherService);
    weatherModifierService = module.get<WeatherModifierService>(WeatherModifierService);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should successfully create a pokemon', async () => {
      const createPokemonDto = {
        nomFr: 'Pikachu',
        numero: 25,
        types: [PokemonType.ELECTRIQUE],
        stats: {
          pv: 35,
          attaque: 55,
          defense: 40,
          attaqueSpeciale: 50,
          defenseSpeciale: 50,
          vitesse: 90,
        },
      };

      const saveMock = jest.fn().mockResolvedValue(createPokemonDto);
      mockPokemonModel.constructor.mockImplementation(() => ({
        save: saveMock,
      }));

      // Mock the constructor to return an object with save method
      (model as any) = function (dto: any) {
        return { ...dto, save: saveMock };
      };
      service = new PokemonService(model as any, weatherService, weatherModifierService);

      const result = await service.create(createPokemonDto);

      expect(saveMock).toHaveBeenCalled();
    });

    it('should throw ConflictException on duplicate key error', async () => {
      const createPokemonDto = {
        nomFr: 'Pikachu',
        numero: 25,
        types: [PokemonType.ELECTRIQUE],
        stats: {
          pv: 35,
          attaque: 55,
          defense: 40,
          attaqueSpeciale: 50,
          defenseSpeciale: 50,
          vitesse: 90,
        },
      };

      const saveMock = jest.fn().mockRejectedValue({ code: 11000 });
      (model as any) = function (dto: any) {
        return { ...dto, save: saveMock };
      };
      service = new PokemonService(model as any, weatherService, weatherModifierService);

      await expect(service.create(createPokemonDto)).rejects.toThrow(ConflictException);
      await expect(service.create(createPokemonDto)).rejects.toThrow(
        'Un Pokémon avec ce nom ou ce numéro existe déjà',
      );
    });
  });

  describe('findAll', () => {
    it('should return an array of pokemons', async () => {
      const pokemons = [mockPokemon, { ...mockPokemon, nomFr: 'Pikachu', numero: 25 }];
      const execMock = jest.fn().mockResolvedValue(pokemons);
      mockPokemonModel.find.mockReturnValue({ exec: execMock });

      const result = await service.findAll();

      expect(result).toEqual(pokemons);
      expect(mockPokemonModel.find).toHaveBeenCalled();
      expect(execMock).toHaveBeenCalled();
    });

    it('should return empty array if no pokemons found', async () => {
      const execMock = jest.fn().mockResolvedValue([]);
      mockPokemonModel.find.mockReturnValue({ exec: execMock });

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a pokemon by id', async () => {
      const execMock = jest.fn().mockResolvedValue(mockPokemon);
      mockPokemonModel.findById.mockReturnValue({ exec: execMock });

      const result = await service.findOne('507f1f77bcf86cd799439011');

      expect(result).toEqual(mockPokemon);
      expect(mockPokemonModel.findById).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
    });

    it('should throw NotFoundException if pokemon not found', async () => {
      const execMock = jest.fn().mockResolvedValue(null);
      mockPokemonModel.findById.mockReturnValue({ exec: execMock });

      await expect(service.findOne('507f1f77bcf86cd799439011')).rejects.toThrow(NotFoundException);
      await expect(service.findOne('507f1f77bcf86cd799439011')).rejects.toThrow(
        "Pokémon avec l'ID 507f1f77bcf86cd799439011 non trouvé",
      );
    });
  });

  describe('findByName', () => {
    it('should return a pokemon by name', async () => {
      const execMock = jest.fn().mockResolvedValue(mockPokemon);
      mockPokemonModel.findOne.mockReturnValue({ exec: execMock });

      const result = await service.findByName('Dracaufeu');

      expect(result).toEqual(mockPokemon);
      expect(mockPokemonModel.findOne).toHaveBeenCalledWith({ nomFr: 'Dracaufeu' });
    });

    it('should throw NotFoundException if pokemon not found', async () => {
      const execMock = jest.fn().mockResolvedValue(null);
      mockPokemonModel.findOne.mockReturnValue({ exec: execMock });

      await expect(service.findByName('Unknown')).rejects.toThrow(NotFoundException);
      await expect(service.findByName('Unknown')).rejects.toThrow('Pokémon Unknown non trouvé');
    });
  });

  describe('update', () => {
    it('should update a pokemon', async () => {
      const updateDto = {
        stats: {
          pv: 80,
          attaque: 90,
          defense: 80,
          attaqueSpeciale: 110,
          defenseSpeciale: 90,
          vitesse: 105,
        },
      };
      const updatedPokemon = { ...mockPokemon, ...updateDto };
      const execMock = jest.fn().mockResolvedValue(updatedPokemon);
      mockPokemonModel.findByIdAndUpdate.mockReturnValue({ exec: execMock });

      const result = await service.update('507f1f77bcf86cd799439011', updateDto);

      expect(result).toEqual(updatedPokemon);
      expect(mockPokemonModel.findByIdAndUpdate).toHaveBeenCalledWith(
        '507f1f77bcf86cd799439011',
        updateDto,
        { new: true },
      );
    });

    it('should throw NotFoundException if pokemon not found', async () => {
      const updateDto = { nomFr: 'Updated Name' };
      const execMock = jest.fn().mockResolvedValue(null);
      mockPokemonModel.findByIdAndUpdate.mockReturnValue({ exec: execMock });

      await expect(service.update('507f1f77bcf86cd799439011', updateDto)).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('should remove a pokemon', async () => {
      const execMock = jest.fn().mockResolvedValue(mockPokemon);
      mockPokemonModel.findByIdAndDelete.mockReturnValue({ exec: execMock });

      await service.remove('507f1f77bcf86cd799439011');

      expect(mockPokemonModel.findByIdAndDelete).toHaveBeenCalledWith('507f1f77bcf86cd799439011');
    });

    it('should throw NotFoundException if pokemon not found', async () => {
      const execMock = jest.fn().mockResolvedValue(null);
      mockPokemonModel.findByIdAndDelete.mockReturnValue({ exec: execMock });

      await expect(service.remove('507f1f77bcf86cd799439011')).rejects.toThrow(NotFoundException);
    });
  });

  describe('getPokemonWithWeather', () => {
    it('should return pokemon with weather modifications', async () => {
      const pokemonName = 'Dracaufeu';
      const city = 'Paris';
      const weatherData = {
        condition: WeatherCondition.CLEAR,
        temperature: 25,
        description: 'clear sky',
        humidity: 50,
        windSpeed: 5,
      };
      const modifiers = {
        pv: 0,
        attaque: 13,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 0,
        vitesse: 15,
      };
      const modifiedStats = {
        pv: 78,
        attaque: 97,
        defense: 78,
        attaqueSpeciale: 119,
        defenseSpeciale: 85,
        vitesse: 115,
      };

      const execMock = jest.fn().mockResolvedValue(mockPokemon);
      mockPokemonModel.findOne.mockReturnValue({ exec: execMock });
      mockWeatherService.getWeather.mockResolvedValue(weatherData);
      mockWeatherModifierService.calculateWeatherModifiers.mockReturnValue(modifiers);
      mockWeatherModifierService.applyWeatherModifiers.mockReturnValue(modifiedStats);

      const result = await service.getPokemonWithWeather(pokemonName, city);

      expect(result).toEqual({
        pokemon: {
          nomFr: mockPokemon.nomFr,
          numero: mockPokemon.numero,
          types: mockPokemon.types,
        },
        city,
        weather: {
          condition: weatherData.condition,
          temperature: weatherData.temperature,
          description: weatherData.description,
        },
        stats: {
          base: mockPokemon.stats,
          modified: expect.objectContaining({
            modifiers: modifiers,
          }),
        },
      });

      expect(mockWeatherService.getWeather).toHaveBeenCalledWith(city);
      expect(mockWeatherModifierService.calculateWeatherModifiers).toHaveBeenCalledWith(
        mockPokemon.types,
        weatherData.condition,
      );
      expect(mockWeatherModifierService.applyWeatherModifiers).toHaveBeenCalledWith(
        mockPokemon.stats,
        modifiers,
      );
    });

    it('should throw NotFoundException if pokemon not found', async () => {
      const execMock = jest.fn().mockResolvedValue(null);
      mockPokemonModel.findOne.mockReturnValue({ exec: execMock });

      await expect(service.getPokemonWithWeather('Unknown', 'Paris')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
