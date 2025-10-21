import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Status')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: "Statut de l'API" })
  @ApiResponse({
    status: 200,
    description: "Informations sur le statut de l'API",
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'OK' },
        message: { type: 'string', example: 'Pokédex API is running' },
        version: { type: 'string', example: '1.0.0' },
        timestamp: { type: 'string', example: '2025-10-20T10:30:00.000Z' },
        services: {
          type: 'object',
          properties: {
            database: { type: 'string', example: 'Connected' },
            cache: { type: 'string', example: 'Connected' },
            weather: { type: 'string', example: 'Available' },
          },
        },
      },
    },
  })
  getStatus() {
    return {
      status: 'OK',
      message: 'Pokédex API is running',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      services: {
        database: 'Connected',
        cache: 'Connected',
        weather: 'Available',
      },
      endpoints: {
        documentation: '/api/docs',
        pokemon: '/api/pokemon',
        weather: '/api/weather',
      },
    };
  }

  @Get('status')
  @ApiOperation({ summary: "Statut de l'API (alias)" })
  @ApiResponse({
    status: 200,
    description: "Informations sur le statut de l'API",
  })
  getStatusAlias() {
    return this.getStatus();
  }

  @Get('health')
  @ApiOperation({ summary: "Health check de l'API" })
  @ApiResponse({
    status: 200,
    description: 'API en bonne santé',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'healthy' },
        uptime: { type: 'number', example: 123.456 },
      },
    },
  })
  getHealth() {
    return {
      status: 'healthy',
      uptime: process.uptime(),
    };
  }
}
