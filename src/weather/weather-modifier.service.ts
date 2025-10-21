import { Injectable } from '@nestjs/common';
import { PokemonType, WeatherCondition, Stats } from '../pokemon/schemas/pokemon.schema';

export interface StatModifiers {
  pv: number;
  attaque: number;
  defense: number;
  attaqueSpeciale: number;
  defenseSpeciale: number;
  vitesse: number;
}

export interface WeatherModifiers {
  [key: string]: StatModifiers;
}

@Injectable()
export class WeatherModifierService {
  private readonly weatherModifiers: Record<PokemonType, WeatherModifiers> = {
    [PokemonType.FEU]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 15,
        defense: 0,
        attaqueSpeciale: 20,
        defenseSpeciale: 0,
        vitesse: 10,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: -20,
        defense: 0,
        attaqueSpeciale: -25,
        defenseSpeciale: 0,
        vitesse: -10,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: -15,
        defense: 0,
        attaqueSpeciale: -15,
        defenseSpeciale: 0,
        vitesse: -20,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.EAU]: {
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 15,
        defense: 10,
        attaqueSpeciale: 25,
        defenseSpeciale: 15,
        vitesse: 0,
      },
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: -10,
        defense: 0,
        attaqueSpeciale: -15,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 10,
        vitesse: -10,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 5,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.PLANTE]: {
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 10,
        defense: 0,
        attaqueSpeciale: 20,
        defenseSpeciale: 10,
        vitesse: 0,
      },
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 10,
        defense: 5,
        attaqueSpeciale: 15,
        defenseSpeciale: 5,
        vitesse: 5,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: -15,
        defense: 0,
        attaqueSpeciale: -10,
        defenseSpeciale: 0,
        vitesse: -15,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.ELECTRIQUE]: {
      [WeatherCondition.THUNDERSTORM]: {
        pv: 0,
        attaque: 25,
        defense: 0,
        attaqueSpeciale: 30,
        defenseSpeciale: 0,
        vitesse: 10,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 15,
        defense: 0,
        attaqueSpeciale: 20,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 15,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 5,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.GLACE]: {
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 20,
        defense: 25,
        attaqueSpeciale: 20,
        defenseSpeciale: 30,
        vitesse: 10,
      },
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: -10,
        defense: -5,
        attaqueSpeciale: -10,
        defenseSpeciale: 0,
        vitesse: -10,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 10,
        attaqueSpeciale: 0,
        defenseSpeciale: 15,
        vitesse: -5,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 5,
        vitesse: 0,
      },
    },
    [PokemonType.VOL]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 10,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 20,
      },
      [WeatherCondition.THUNDERSTORM]: {
        pv: 0,
        attaque: -15,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -25,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: -5,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -15,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 10,
      },
    },
    // Types neutres avec des effets plus légers
    [PokemonType.NORMAL]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 5,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 5,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -10,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.COMBAT]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 10,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 10,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: -5,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: -10,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -15,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.POISON]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 5,
        vitesse: 0,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 10,
        vitesse: 0,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: -5,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.SOL]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 10,
        defense: 10,
        attaqueSpeciale: 0,
        defenseSpeciale: 5,
        vitesse: 0,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: -10,
        defense: -5,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -10,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -15,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.PSY]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 5,
        vitesse: 5,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 10,
        vitesse: 0,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.INSECTE]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 5,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 10,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: -5,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -10,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: -10,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -20,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.ROCHE]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 5,
        defense: 10,
        attaqueSpeciale: 0,
        defenseSpeciale: 10,
        vitesse: 0,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 5,
        vitesse: -10,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.SPECTRE]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 5,
        vitesse: 0,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 5,
        vitesse: 0,
      },
    },
    [PokemonType.DRAGON]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 10,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 0,
        vitesse: 5,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 5,
        vitesse: 0,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.TENEBRES]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 5,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 10,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 0,
        vitesse: 5,
      },
    },
    [PokemonType.ACIER]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 5,
        attaqueSpeciale: 0,
        defenseSpeciale: 5,
        vitesse: 0,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 10,
        attaqueSpeciale: 0,
        defenseSpeciale: 10,
        vitesse: 0,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: 0,
      },
    },
    [PokemonType.FEE]: {
      [WeatherCondition.CLEAR]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 10,
        defenseSpeciale: 10,
        vitesse: 10,
      },
      [WeatherCondition.RAIN]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 5,
        vitesse: 0,
      },
      [WeatherCondition.SNOW]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 0,
        defenseSpeciale: 0,
        vitesse: -5,
      },
      [WeatherCondition.CLOUDS]: {
        pv: 0,
        attaque: 0,
        defense: 0,
        attaqueSpeciale: 5,
        defenseSpeciale: 5,
        vitesse: 0,
      },
    },
  };

  /**
   * Calcule les modificateurs de stats pour un Pokémon selon la météo
   */
  calculateWeatherModifiers(types: PokemonType[], weather: string): StatModifiers {
    const finalModifiers: StatModifiers = {
      pv: 0,
      attaque: 0,
      defense: 0,
      attaqueSpeciale: 0,
      defenseSpeciale: 0,
      vitesse: 0,
    };

    // Pour chaque type du Pokémon, on applique les modificateurs
    types.forEach((type) => {
      const typeModifiers = this.weatherModifiers[type];
      if (typeModifiers && typeModifiers[weather]) {
        const modifiers = typeModifiers[weather];

        finalModifiers.pv += modifiers.pv;
        finalModifiers.attaque += modifiers.attaque;
        finalModifiers.defense += modifiers.defense;
        finalModifiers.attaqueSpeciale += modifiers.attaqueSpeciale;
        finalModifiers.defenseSpeciale += modifiers.defenseSpeciale;
        finalModifiers.vitesse += modifiers.vitesse;
      }
    });

    // Pour les Pokémon double type, on divise par 2 pour éviter des bonus trop importants
    if (types.length > 1) {
      Object.keys(finalModifiers).forEach((key) => {
        finalModifiers[key] = Math.round(finalModifiers[key] / 2);
      });
    }

    return finalModifiers;
  }

  /**
   * Applique les modificateurs aux stats de base
   */
  applyWeatherModifiers(baseStats: Stats, modifiers: StatModifiers): Stats {
    return {
      pv: Math.max(1, baseStats.pv + modifiers.pv),
      attaque: Math.max(1, baseStats.attaque + modifiers.attaque),
      defense: Math.max(1, baseStats.defense + modifiers.defense),
      attaqueSpeciale: Math.max(1, baseStats.attaqueSpeciale + modifiers.attaqueSpeciale),
      defenseSpeciale: Math.max(1, baseStats.defenseSpeciale + modifiers.defenseSpeciale),
      vitesse: Math.max(1, baseStats.vitesse + modifiers.vitesse),
    };
  }

  /**
   * Récupère tous les modificateurs disponibles pour un type donné
   */
  getModifiersForType(type: PokemonType): WeatherModifiers {
    return this.weatherModifiers[type] || {};
  }

  /**
   * Récupère toutes les conditions météo supportées
   */
  getSupportedWeatherConditions(): string[] {
    return Object.values(WeatherCondition);
  }
}
