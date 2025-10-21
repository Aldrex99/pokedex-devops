import { Test, TestingModule } from '@nestjs/testing';
import { WeatherModifierService } from './weather-modifier.service';
import { PokemonType, WeatherCondition, Stats } from '../pokemon/schemas/pokemon.schema';

describe('WeatherModifierService', () => {
  let service: WeatherModifierService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WeatherModifierService],
    }).compile();

    service = module.get<WeatherModifierService>(WeatherModifierService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('calculateWeatherModifiers', () => {
    it('should return positive modifiers for Fire type in Clear weather', () => {
      const types = [PokemonType.FEU];
      const weather = WeatherCondition.CLEAR;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.attaque).toBe(15);
      expect(modifiers.attaqueSpeciale).toBe(20);
      expect(modifiers.vitesse).toBe(10);
    });

    it('should return negative modifiers for Fire type in Rain', () => {
      const types = [PokemonType.FEU];
      const weather = WeatherCondition.RAIN;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.attaque).toBe(-20);
      expect(modifiers.attaqueSpeciale).toBe(-25);
      expect(modifiers.vitesse).toBe(-10);
    });

    it('should return positive modifiers for Water type in Rain', () => {
      const types = [PokemonType.EAU];
      const weather = WeatherCondition.RAIN;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.attaque).toBe(15);
      expect(modifiers.defense).toBe(10);
      expect(modifiers.attaqueSpeciale).toBe(25);
      expect(modifiers.defenseSpeciale).toBe(15);
    });

    it('should return positive modifiers for Electric type in Thunderstorm', () => {
      const types = [PokemonType.ELECTRIQUE];
      const weather = WeatherCondition.THUNDERSTORM;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.attaque).toBe(25);
      expect(modifiers.attaqueSpeciale).toBe(30);
      expect(modifiers.vitesse).toBe(10);
    });

    it('should return positive modifiers for Ice type in Snow', () => {
      const types = [PokemonType.GLACE];
      const weather = WeatherCondition.SNOW;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.attaque).toBe(20);
      expect(modifiers.defense).toBe(25);
      expect(modifiers.attaqueSpeciale).toBe(20);
      expect(modifiers.defenseSpeciale).toBe(30);
      expect(modifiers.vitesse).toBe(10);
    });

    it('should divide modifiers by 2 for dual-type Pokemon', () => {
      const types = [PokemonType.FEU, PokemonType.VOL];
      const weather = WeatherCondition.CLEAR;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      // Fire type in Clear: attack +15, special attack +20, speed +10
      // Flying type in Clear: attack +10, speed +20
      // Combined before division: attack +25, special attack +20, speed +30
      // After division by 2: attack +13, special attack +10, speed +15 (rounded)
      expect(modifiers.attaque).toBe(13);
      expect(modifiers.attaqueSpeciale).toBe(10);
      expect(modifiers.vitesse).toBe(15);
    });

    it('should return zero modifiers for unknown weather condition', () => {
      const types = [PokemonType.FEU];
      const weather = 'UnknownWeather';

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.pv).toBe(0);
      expect(modifiers.attaque).toBe(0);
      expect(modifiers.defense).toBe(0);
      expect(modifiers.attaqueSpeciale).toBe(0);
      expect(modifiers.defenseSpeciale).toBe(0);
      expect(modifiers.vitesse).toBe(0);
    });

    it('should return zero modifiers for neutral weather (Clouds) for Fire type', () => {
      const types = [PokemonType.FEU];
      const weather = WeatherCondition.CLOUDS;

      const modifiers = service.calculateWeatherModifiers(types, weather);

      expect(modifiers.pv).toBe(0);
      expect(modifiers.attaque).toBe(0);
      expect(modifiers.defense).toBe(0);
      expect(modifiers.attaqueSpeciale).toBe(0);
      expect(modifiers.defenseSpeciale).toBe(0);
      expect(modifiers.vitesse).toBe(0);
    });
  });

  describe('applyWeatherModifiers', () => {
    it('should apply positive modifiers to base stats', () => {
      const baseStats: Stats = {
        pv: 100,
        attaque: 50,
        defense: 50,
        attaqueSpeciale: 60,
        defenseSpeciale: 60,
        vitesse: 40,
      };

      const modifiers = {
        pv: 10,
        attaque: 15,
        defense: 5,
        attaqueSpeciale: 20,
        defenseSpeciale: 10,
        vitesse: 15,
      };

      const result = service.applyWeatherModifiers(baseStats, modifiers);

      expect(result.pv).toBe(110);
      expect(result.attaque).toBe(65);
      expect(result.defense).toBe(55);
      expect(result.attaqueSpeciale).toBe(80);
      expect(result.defenseSpeciale).toBe(70);
      expect(result.vitesse).toBe(55);
    });

    it('should apply negative modifiers to base stats', () => {
      const baseStats: Stats = {
        pv: 100,
        attaque: 50,
        defense: 50,
        attaqueSpeciale: 60,
        defenseSpeciale: 60,
        vitesse: 40,
      };

      const modifiers = {
        pv: -10,
        attaque: -20,
        defense: -5,
        attaqueSpeciale: -25,
        defenseSpeciale: -10,
        vitesse: -15,
      };

      const result = service.applyWeatherModifiers(baseStats, modifiers);

      expect(result.pv).toBe(90);
      expect(result.attaque).toBe(30);
      expect(result.defense).toBe(45);
      expect(result.attaqueSpeciale).toBe(35);
      expect(result.defenseSpeciale).toBe(50);
      expect(result.vitesse).toBe(25);
    });

    it('should not allow stats to go below 1', () => {
      const baseStats: Stats = {
        pv: 10,
        attaque: 10,
        defense: 10,
        attaqueSpeciale: 10,
        defenseSpeciale: 10,
        vitesse: 10,
      };

      const modifiers = {
        pv: -50,
        attaque: -50,
        defense: -50,
        attaqueSpeciale: -50,
        defenseSpeciale: -50,
        vitesse: -50,
      };

      const result = service.applyWeatherModifiers(baseStats, modifiers);

      expect(result.pv).toBe(1);
      expect(result.attaque).toBe(1);
      expect(result.defense).toBe(1);
      expect(result.attaqueSpeciale).toBe(1);
      expect(result.defenseSpeciale).toBe(1);
      expect(result.vitesse).toBe(1);
    });

    it('should handle zero modifiers correctly', () => {
      const baseStats: Stats = {
        pv: 100,
        attaque: 50,
        defense: 50,
        attaqueSpeciale: 60,
        defenseSpeciale: 60,
        vitesse: 40,
      };

      const modifiers = {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      };

      const result = service.applyWeatherModifiers(baseStats, modifiers);

      expect(result).toEqual(baseStats);
    });
  });

  describe('getModifiersForType', () => {
    it('should return modifiers for Fire type', () => {
      const modifiers = service.getModifiersForType(PokemonType.FEU);

      expect(modifiers).toBeDefined();
      expect(modifiers[WeatherCondition.CLEAR]).toBeDefined();
      expect(modifiers[WeatherCondition.RAIN]).toBeDefined();
      expect(modifiers[WeatherCondition.SNOW]).toBeDefined();
    });

    it('should return modifiers for Water type', () => {
      const modifiers = service.getModifiersForType(PokemonType.EAU);

      expect(modifiers).toBeDefined();
      expect(modifiers[WeatherCondition.RAIN]).toBeDefined();
      expect(modifiers[WeatherCondition.CLEAR]).toBeDefined();
    });

    it('should return empty object for unknown type', () => {
      const modifiers = service.getModifiersForType('UnknownType' as PokemonType);

      expect(modifiers).toEqual({});
    });
  });

  describe('getSupportedWeatherConditions', () => {
    it('should return all supported weather conditions', () => {
      const conditions = service.getSupportedWeatherConditions();

      expect(conditions).toContain(WeatherCondition.CLEAR);
      expect(conditions).toContain(WeatherCondition.RAIN);
      expect(conditions).toContain(WeatherCondition.SNOW);
      expect(conditions).toContain(WeatherCondition.CLOUDS);
      expect(conditions).toContain(WeatherCondition.THUNDERSTORM);
      expect(conditions).toContain(WeatherCondition.DRIZZLE);
      expect(conditions).toContain(WeatherCondition.MIST);
      expect(conditions).toContain(WeatherCondition.FOG);
    });

    it('should return an array', () => {
      const conditions = service.getSupportedWeatherConditions();

      expect(Array.isArray(conditions)).toBe(true);
      expect(conditions.length).toBeGreaterThan(0);
    });
  });
});
