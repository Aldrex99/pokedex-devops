import { Test, TestingModule } from '@nestjs/testing';
import { WeatherService } from './weather.service';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { NotFoundException } from '@nestjs/common';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('WeatherService', () => {
  let service: WeatherService;
  let cacheManager: any;
  let configService: ConfigService;

  const mockCacheManager = {
    get: jest.fn(),
    set: jest.fn(),
    del: jest.fn(),
    store: {
      reset: jest.fn(),
    },
  };

  const mockConfigService = {
    get: jest.fn((key: string) => {
      const config = {
        WEATHER_API_KEY: 'test-api-key',
        WEATHER_API_URL: 'https://api.openweathermap.org/data/2.5/weather',
      };
      return config[key];
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WeatherService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
        {
          provide: CACHE_MANAGER,
          useValue: mockCacheManager,
        },
      ],
    }).compile();

    service = module.get<WeatherService>(WeatherService);
    cacheManager = module.get(CACHE_MANAGER);
    configService = module.get<ConfigService>(ConfigService);

    // Reset mocks before each test
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getCoordinates', () => {
    it('should return cached coordinates if available', async () => {
      const city = 'Paris';
      const cachedData = {
        lat: 48.8566,
        lon: 2.3522,
        name: 'Paris',
        country: 'FR',
        state: undefined,
      };

      mockCacheManager.get.mockResolvedValue(cachedData);

      const result = await service.getCoordinates(city);

      expect(result).toEqual(cachedData);
      expect(mockCacheManager.get).toHaveBeenCalledWith('geocoding:paris');
      expect(mockedAxios.get).not.toHaveBeenCalled();
    });

    it('should fetch and cache coordinates if not in cache', async () => {
      const city = 'Paris';
      const apiResponse = {
        data: [
          {
            lat: 48.8566,
            lon: 2.3522,
            name: 'Paris',
            country: 'FR',
            state: 'Île-de-France',
          },
        ],
      };

      mockCacheManager.get.mockResolvedValue(null);
      mockedAxios.get.mockResolvedValue(apiResponse);

      const result = await service.getCoordinates(city);

      expect(result).toEqual({
        lat: 48.8566,
        lon: 2.3522,
        name: 'Paris',
        country: 'FR',
        state: 'Île-de-France',
      });
      expect(mockCacheManager.set).toHaveBeenCalledWith(
        'geocoding:paris',
        expect.any(Object),
        86400000,
      );
    });

    it('should throw NotFoundException if city is not found', async () => {
      const city = 'NonExistentCity';

      mockCacheManager.get.mockResolvedValue(null);
      mockedAxios.get.mockResolvedValue({ data: [] });

      await expect(service.getCoordinates(city)).rejects.toThrow(
        'Ville "NonExistentCity" non trouvée',
      );
    });

    it('should throw NotFoundException on 404 error', async () => {
      const city = 'InvalidCity';

      mockCacheManager.get.mockResolvedValue(null);
      mockedAxios.get.mockRejectedValue({
        response: { status: 404 },
      });

      await expect(service.getCoordinates(city)).rejects.toThrow(NotFoundException);
    });

    it('should throw error on 401 unauthorized', async () => {
      const city = 'Paris';

      mockCacheManager.get.mockResolvedValue(null);
      mockedAxios.get.mockRejectedValue({
        response: { status: 401 },
      });

      await expect(service.getCoordinates(city)).rejects.toThrow(
        'Clé API météo invalide. Veuillez configurer WEATHER_API_KEY dans le fichier .env',
      );
    });

    it('should throw generic error on other errors', async () => {
      const city = 'Paris';

      mockCacheManager.get.mockResolvedValue(null);
      mockedAxios.get.mockRejectedValue(new Error('Network error'));

      await expect(service.getCoordinates(city)).rejects.toThrow('Erreur lors du géocodage');
    });
  });

  describe('getWeather', () => {
    it('should return cached weather if available', async () => {
      const city = 'Paris';
      const cachedWeather = {
        condition: 'Clear',
        temperature: 20,
        description: 'clear sky',
        humidity: 50,
        windSpeed: 5,
      };

      mockCacheManager.get.mockResolvedValue(cachedWeather);

      const result = await service.getWeather(city);

      expect(result).toEqual(cachedWeather);
      expect(mockCacheManager.get).toHaveBeenCalledWith('weather:paris');
      expect(mockedAxios.get).not.toHaveBeenCalled();
    });

    it('should fetch and cache weather if not in cache', async () => {
      const city = 'Paris';
      const coordinates = {
        lat: 48.8566,
        lon: 2.3522,
        name: 'Paris',
        country: 'FR',
        state: undefined,
      };
      const weatherResponse = {
        data: {
          weather: [
            {
              main: 'Clear',
              description: 'clear sky',
            },
          ],
          main: {
            temp: 20,
            humidity: 50,
          },
          wind: {
            speed: 5,
          },
        },
        status: 200,
      };

      mockCacheManager.get.mockResolvedValueOnce(null); // weather cache
      mockCacheManager.get.mockResolvedValueOnce(coordinates); // geocoding cache
      mockedAxios.get.mockResolvedValue(weatherResponse);

      const result = await service.getWeather(city);

      expect(result).toEqual({
        condition: 'Clear',
        temperature: 20,
        description: 'clear sky',
        humidity: 50,
        windSpeed: 5,
      });
      expect(mockCacheManager.set).toHaveBeenCalledWith('weather:paris', expect.any(Object));
    });

    it('should handle missing wind data', async () => {
      const city = 'Paris';
      const coordinates = {
        lat: 48.8566,
        lon: 2.3522,
        name: 'Paris',
        country: 'FR',
        state: undefined,
      };
      const weatherResponse = {
        data: {
          weather: [
            {
              main: 'Rain',
              description: 'light rain',
            },
          ],
          main: {
            temp: 15,
            humidity: 80,
          },
          wind: {}, // Missing speed
        },
        status: 200,
      };

      mockCacheManager.get.mockResolvedValueOnce(null); // weather cache
      mockCacheManager.get.mockResolvedValueOnce(coordinates); // geocoding cache
      mockedAxios.get.mockResolvedValue(weatherResponse);

      const result = await service.getWeather(city);

      expect(result.windSpeed).toBe(0);
    });

    it('should throw NotFoundException on 404 error', async () => {
      const city = 'Paris';
      const geocodingResponse = {
        data: [
          {
            lat: 48.8566,
            lon: 2.3522,
            name: 'Paris',
            country: 'FR',
            state: 'Île-de-France',
          },
        ],
      };

      mockCacheManager.get.mockResolvedValueOnce(null); // weather cache
      mockCacheManager.get.mockResolvedValueOnce(null); // geocoding cache
      mockedAxios.get
        .mockResolvedValueOnce(geocodingResponse) // geocoding API call
        .mockRejectedValueOnce({ response: { status: 404 } }); // weather API call

      await expect(service.getWeather(city)).rejects.toThrow(
        'Données météo non disponibles pour "Paris"',
      );
    });

    it('should throw error on 401 unauthorized', async () => {
      const city = 'Paris';
      const geocodingResponse = {
        data: [
          {
            lat: 48.8566,
            lon: 2.3522,
            name: 'Paris',
            country: 'FR',
            state: 'Île-de-France',
          },
        ],
      };

      mockCacheManager.get.mockResolvedValueOnce(null); // weather cache
      mockCacheManager.get.mockResolvedValueOnce(null); // geocoding cache
      mockedAxios.get
        .mockResolvedValueOnce(geocodingResponse) // geocoding API call
        .mockRejectedValueOnce({ response: { status: 401 } }); // weather API call

      await expect(service.getWeather(city)).rejects.toThrow(
        'Clé API météo invalide. Veuillez configurer WEATHER_API_KEY dans le fichier .env',
      );
    });

    it('should throw generic error on other errors', async () => {
      const city = 'Paris';
      const geocodingResponse = {
        data: [
          {
            lat: 48.8566,
            lon: 2.3522,
            name: 'Paris',
            country: 'FR',
            state: 'Île-de-France',
          },
        ],
      };

      mockCacheManager.get.mockResolvedValueOnce(null); // weather cache
      mockCacheManager.get.mockResolvedValueOnce(null); // geocoding cache
      mockedAxios.get
        .mockResolvedValueOnce(geocodingResponse) // geocoding API call
        .mockRejectedValueOnce(new Error('Network error')); // weather API call

      await expect(service.getWeather(city)).rejects.toThrow(
        'Erreur lors de la récupération de la météo',
      );
    });
  });

  describe('clearCache', () => {
    it('should clear cache for specific city', async () => {
      const city = 'Paris';

      await service.clearCache(city);

      expect(mockCacheManager.del).toHaveBeenCalledWith('weather:paris');
      expect(mockCacheManager.del).toHaveBeenCalledWith('geocoding:paris');
      expect(mockCacheManager.del).toHaveBeenCalledTimes(2);
    });

    it('should clear all cache if no city is provided', async () => {
      await service.clearCache();

      expect(mockCacheManager.store.reset).toHaveBeenCalled();
    });

    it('should handle cache without reset method', async () => {
      const cacheWithoutReset = {
        ...mockCacheManager,
        store: {},
      };

      const moduleWithoutReset = await Test.createTestingModule({
        providers: [
          WeatherService,
          {
            provide: ConfigService,
            useValue: mockConfigService,
          },
          {
            provide: CACHE_MANAGER,
            useValue: cacheWithoutReset,
          },
        ],
      }).compile();

      const serviceWithoutReset = moduleWithoutReset.get<WeatherService>(WeatherService);

      // Should not throw error
      await expect(serviceWithoutReset.clearCache()).resolves.not.toThrow();
    });
  });
});
