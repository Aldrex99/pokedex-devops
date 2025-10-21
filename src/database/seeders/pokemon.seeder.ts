import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { PokemonService } from '../../pokemon/pokemon.service';
import { PokemonType } from '../../pokemon/schemas/pokemon.schema';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const pokemonService = app.get(PokemonService);

  console.log('🌱 Début du seeding avec le nouveau système météo...');

  const pokemons = [
    {
      nomFr: 'Bulbizarre',
      numero: 1,
      types: [PokemonType.PLANTE, PokemonType.POISON],
      stats: {
        pv: 45,
        attaque: 49,
        defense: 49,
        attaqueSpeciale: 65,
        defenseSpeciale: 65,
        vitesse: 45,
      },
    },
    {
      nomFr: 'Salamèche',
      numero: 4,
      types: [PokemonType.FEU],
      stats: {
        pv: 39,
        attaque: 52,
        defense: 43,
        attaqueSpeciale: 60,
        defenseSpeciale: 50,
        vitesse: 65,
      },
    },
    {
      nomFr: 'Carapuce',
      numero: 7,
      types: [PokemonType.EAU],
      stats: {
        pv: 44,
        attaque: 48,
        defense: 65,
        attaqueSpeciale: 50,
        defenseSpeciale: 64,
        vitesse: 43,
      },
    },
    {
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
    },
    {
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
    },
    {
      nomFr: 'Florizarre',
      numero: 3,
      types: [PokemonType.PLANTE, PokemonType.POISON],
      stats: {
        pv: 80,
        attaque: 82,
        defense: 83,
        attaqueSpeciale: 100,
        defenseSpeciale: 100,
        vitesse: 80,
      },
    },
    {
      nomFr: 'Tortank',
      numero: 9,
      types: [PokemonType.EAU],
      stats: {
        pv: 79,
        attaque: 83,
        defense: 100,
        attaqueSpeciale: 85,
        defenseSpeciale: 105,
        vitesse: 78,
      },
    },
    {
      nomFr: 'Raichu',
      numero: 26,
      types: [PokemonType.ELECTRIQUE],
      stats: {
        pv: 60,
        attaque: 90,
        defense: 55,
        attaqueSpeciale: 90,
        defenseSpeciale: 80,
        vitesse: 110,
      },
    },
    {
      nomFr: 'Artikodin',
      numero: 144,
      types: [PokemonType.GLACE, PokemonType.VOL],
      stats: {
        pv: 90,
        attaque: 85,
        defense: 100,
        attaqueSpeciale: 95,
        defenseSpeciale: 125,
        vitesse: 85,
      },
    },
    {
      nomFr: 'Électhor',
      numero: 145,
      types: [PokemonType.ELECTRIQUE, PokemonType.VOL],
      stats: {
        pv: 90,
        attaque: 90,
        defense: 85,
        attaqueSpeciale: 125,
        defenseSpeciale: 90,
        vitesse: 100,
      },
    },
    {
      nomFr: 'Sulfura',
      numero: 146,
      types: [PokemonType.FEU, PokemonType.VOL],
      stats: {
        pv: 90,
        attaque: 100,
        defense: 90,
        attaqueSpeciale: 125,
        defenseSpeciale: 85,
        vitesse: 90,
      },
    },
    {
      nomFr: 'Mewtwo',
      numero: 150,
      types: [PokemonType.PSY],
      stats: {
        pv: 106,
        attaque: 110,
        defense: 90,
        attaqueSpeciale: 154,
        defenseSpeciale: 90,
        vitesse: 130,
      },
    },
  ];

  try {
    for (const pokemonData of pokemons) {
      try {
        await pokemonService.create(pokemonData);
        console.log(`✅ ${pokemonData.nomFr} créé avec succès`);
      } catch (error) {
        if (error.status === 409) {
          console.log(`⚠️  ${pokemonData.nomFr} existe déjà, ignoré`);
        } else {
          console.error(`❌ Erreur lors de la création de ${pokemonData.nomFr}:`, error.message);
        }
      }
    }

    console.log('🎉 Seeding terminé avec le nouveau système météo !');
    console.log(
      '📋 Les effets météo sont maintenant calculés dynamiquement selon les types de Pokémon',
    );
  } catch (error) {
    console.error('❌ Erreur globale lors du seeding:', error);
  } finally {
    await app.close();
  }
}

seed();
