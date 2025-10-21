export interface WeatherData {
  condition: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
}

export interface GeocodingData {
  lat: number;
  lon: number;
  name: string;
  country: string;
  state?: string;
}
