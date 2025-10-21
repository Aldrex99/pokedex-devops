import { Module } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { WeatherModifierService } from './weather-modifier.service';

@Module({
  controllers: [WeatherController],
  providers: [WeatherService, WeatherModifierService],
  exports: [WeatherService, WeatherModifierService],
})
export class WeatherModule {}
