import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import axios from 'axios';
import { WeatherData, GeocodingData } from './interfaces/weather-data.interface';

@Injectable()
export class WeatherService {
  private readonly apiKey: string;
  private readonly apiUrl: string;
  private readonly geocodingUrl: string;

  constructor(
    private configService: ConfigService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {
    this.apiKey = this.configService.get<string>('WEATHER_API_KEY');
    this.apiUrl = this.configService.get<string>('WEATHER_API_URL');
    this.geocodingUrl = 'https://api.openweathermap.org/geo/1.0/direct';
  }

  async getCoordinates(city: string): Promise<GeocodingData> {
    const geocodingCacheKey = `geocoding:${city.toLowerCase()}`;

    // Vérifier si les coordonnées sont dans le cache
    const cachedCoordinates = await this.cacheManager.get<GeocodingData>(geocodingCacheKey);
    if (cachedCoordinates) {
      console.log(`✅ Coordonnées pour ${city} récupérées depuis le cache Redis`);
      return cachedCoordinates;
    }

    console.log(`🌍 Géocodage pour ${city}`);
    try {
      const response = await axios.get(this.geocodingUrl, {
        params: {
          q: city,
          limit: 1,
          appid: this.apiKey,
        },
      });

      if (!response.data || response.data.length === 0) {
        throw new NotFoundException(`Ville "${city}" non trouvée`);
      }

      const geocodingData: GeocodingData = {
        lat: response.data[0].lat,
        lon: response.data[0].lon,
        name: response.data[0].name,
        country: response.data[0].country,
        state: response.data[0].state,
      };

      // Stocker dans le cache Redis (les coordonnées changent rarement)
      await this.cacheManager.set(geocodingCacheKey, geocodingData, 86400000); // 24h en ms
      console.log(`💾 Coordonnées pour ${city} mises en cache Redis`);

      return geocodingData;
    } catch (error) {
      if (error.response?.status === 404 || error.response?.status === 400) {
        throw new NotFoundException(`Ville "${city}" non trouvée`);
      }
      if (error.response?.status === 401) {
        throw new Error(
          'Clé API météo invalide. Veuillez configurer WEATHER_API_KEY dans le fichier .env',
        );
      }
      throw new Error(`Erreur lors du géocodage: ${error.message}`);
    }
  }

  async getWeather(city: string): Promise<WeatherData> {
    // Créer une clé de cache unique pour cette ville
    const cacheKey = `weather:${city.toLowerCase()}`;

    // Vérifier si les données sont dans le cache
    const cachedWeather = await this.cacheManager.get<WeatherData>(cacheKey);
    if (cachedWeather) {
      console.log(`✅ Météo pour ${city} récupérée depuis le cache Redis`);
      return cachedWeather;
    }

    // Récupérer les coordonnées via géocodage
    const coordinates = await this.getCoordinates(city);

    // Si pas dans le cache, appeler l'API météo avec les coordonnées
    console.log(`🌐 Appel de l'API météo pour ${city} (${coordinates.lat}, ${coordinates.lon})`);
    try {
      const response = await axios.get(this.apiUrl, {
        params: {
          lat: coordinates.lat,
          lon: coordinates.lon,
          appid: this.apiKey,
          units: 'metric',
          lang: 'fr',
        },
        timeout: 10000, // 10 secondes de timeout
      });

      console.log("✅ Réponse de l'API météo reçue:", {
        status: response.status,
        hasWeatherData: !!response.data?.weather?.[0],
        hasMainData: !!response.data?.main,
        hasWindData: !!response.data?.wind,
      });

      const weatherData: WeatherData = {
        condition: response.data.weather[0].main, // Rain, Clear, Snow, Clouds, etc.
        temperature: response.data.main.temp,
        description: response.data.weather[0].description,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind?.speed || 0,
      };

      // Stocker dans le cache Redis
      await this.cacheManager.set(cacheKey, weatherData);
      console.log(`💾 Météo pour ${city} mise en cache Redis`);

      return weatherData;
    } catch (error) {
      console.error('❌ Erreur API météo:', {
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        message: error.message,
        url: this.apiUrl,
        params: {
          lat: coordinates.lat,
          lon: coordinates.lon,
          appid: this.apiKey ? '***CONFIGURÉ***' : 'NON CONFIGURÉ',
          units: 'metric',
          lang: 'fr',
        },
      });

      if (error.response?.status === 404) {
        throw new NotFoundException(`Données météo non disponibles pour "${city}"`);
      }
      if (error.response?.status === 401) {
        throw new Error(
          'Clé API météo invalide. Veuillez configurer WEATHER_API_KEY dans le fichier .env',
        );
      }
      throw new Error(`Erreur lors de la récupération de la météo: ${error.message}`);
    }
  }

  async clearCache(city?: string): Promise<void> {
    if (city) {
      const weatherCacheKey = `weather:${city.toLowerCase()}`;
      const geocodingCacheKey = `geocoding:${city.toLowerCase()}`;
      await this.cacheManager.del(weatherCacheKey);
      await this.cacheManager.del(geocodingCacheKey);
      console.log(`🗑️ Cache météo et géocodage supprimé pour ${city}`);
    } else {
      // Vider tout le cache (méthode compatible)
      const store = (this.cacheManager as any).store;
      if (store && store.reset) {
        await store.reset();
      }
      console.log(`🗑️ Tout le cache a été vidé`);
    }
  }
}
