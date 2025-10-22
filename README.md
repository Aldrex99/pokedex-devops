# 🎮 Pokédex API

API REST pour gérer un mini Pokédex avec intégration de données météo et modification dynamique des statistiques des Pokémon.

## 🚀 Technologies

- **Backend**: NestJS + TypeScript
- **Base de données**: MongoDB + Mongoose
- **Cache**: Redis
- **Conteneurisation**: Docker + Docker Compose
- **Documentation**: Swagger
- **Tests**: Jest

## �📋 Fonctionnalités

- ✅ CRUD complet pour les Pokémon
- ✅ Géocodage automatique des villes (nom → latitude/longitude)
- ✅ Récupération de la météo avec cache Redis
- ✅ Modification des stats des Pokémon selon la météo
- ✅ Seeder pour pré-remplir la base de données
- ✅ Documentation API interactive (Swagger)
- ✅ Architecture complètement dockerisée
- ✅ Tests unitaires avec Jest

## 🛠️ Installation

### Prérequis

- Docker & Docker Compose installés
- Une clé API OpenWeatherMap (gratuite) : [https://openweathermap.org/api](https://openweathermap.org/api)

### ⚡ Quick Start

1. **Cloner le projet** (si depuis Git)

   ```bash
   git clone <votre-repo>
   cd pokedex
   ```

2. **Configurer les variables d'environnement**

   Copiez le fichier exemple et configurez-le :

   ```bash
   # Développement
   cp .env.example .env

   # Production
   cp .env.production.example .env.production
   ```

   Modifiez `.env` et ajoutez votre clé API météo :

   ```env
   WEATHER_API_KEY=votre_clé_api_ici
   ```

3. **Démarrer en mode développement**

   ```bash
   docker-compose up
   ```

   Ou en arrière-plan :

   ```bash
   docker-compose up -d
   ```

4. **Vérifier que les services sont actifs**

   ```bash
   docker-compose ps
   ```

   Vous devriez voir 3 conteneurs en cours d'exécution :
   - `pokedex-api-dev` (port 3000)
   - `pokedex-mongo-dev` (port 27016)
   - `pokedex-redis-dev` (port 6379)

### Mode Production

Pour démarrer en mode production optimisé :

```bash
# Build l'image de production
docker-compose -f docker-compose.prod.yml build

# Démarrer
docker-compose -f docker-compose.prod.yml up -d
```

## �📊 Seeding de la base de données

Pour pré-remplir la base avec des Pokémon :

```bash
docker-compose exec app npm run seed
```

Cela va créer 8 Pokémon avec leurs stats et effets météo configurés.

## 📖 Utilisation de l'API

### Documentation Swagger

Accédez à la documentation interactive : **[http://localhost:3000/api/docs](http://localhost:3000/api/docs)**

### Endpoints principaux

#### 📊 Statut & Santé

- `GET /` - Statut général de l'API avec informations détaillées
- `GET /api/status` - Statut de l'API (alias)
- `GET /api/health` - Health check simple (uptime)

#### 🎯 Pokémon

- `GET /api/pokemon` - Liste tous les Pokémon
- `GET /api/pokemon/:id` - Récupère un Pokémon par ID
- `POST /api/pokemon` - Crée un nouveau Pokémon
- `PATCH /api/pokemon/:id` - Met à jour un Pokémon
- `DELETE /api/pokemon/:id` - Supprime un Pokémon
- `GET /api/pokemon/weather?pokemon=Pikachu&city=Paris` - Récupère un Pokémon avec stats modifiées par la météo

#### 🌤️ Météo

- `GET /api/weather?city=Paris` - Récupère la météo (avec cache Redis)
- `GET /api/weather/coordinates?city=Paris` - Récupère les coordonnées d'une ville via géocodage
- `DELETE /api/weather/cache` - Vide tout le cache
- `DELETE /api/weather/cache/:city` - Vide le cache d'une ville

### Exemples de requêtes

#### Vérifier le statut de l'API

```bash
curl http://localhost:3000/
```

Réponse :

```json
{
  "status": "OK",
  "message": "Pokédex API is running",
  "version": "1.0.0",
  "timestamp": "2025-10-20T10:15:51.382Z",
  "services": {
    "database": "Connected",
    "cache": "Connected",
    "weather": "Available"
  },
  "endpoints": {
    "documentation": "/api/docs",
    "pokemon": "/api/pokemon",
    "weather": "/api/weather"
  }
}
```

#### Récupérer tous les Pokémon

```bash
curl http://localhost:3000/api/pokemon
```

#### Récupérer les coordonnées d'une ville

```bash
curl "http://localhost:3000/api/weather/coordinates?city=Paris"
```

Réponse :

```json
{
  "lat": 48.8566,
  "lon": 2.3522,
  "name": "Paris",
  "country": "FR",
  "state": "Île-de-France"
}
```

#### Récupérer Pikachu avec la météo de Paris

```bash
curl "http://localhost:3000/api/pokemon/weather?pokemon=Pikachu&city=Paris"
```

Réponse :

```json
{
  "pokemon": {
    "nomFr": "Pikachu",
    "numero": 25,
    "types": ["electrique"]
  },
  "city": "Paris",
  "weather": {
    "condition": "Clouds",
    "temperature": 15.5,
    "description": "nuageux"
  },
  "stats": {
    "base": {
      "pv": 35,
      "attaque": 55,
      "defense": 40,
      "attaqueSpeciale": 50,
      "defenseSpeciale": 50,
      "vitesse": 90
    },
    "modified": {
      "pv": 35,
      "attaque": 60,
      "defense": 40,
      "attaqueSpeciale": 55,
      "defenseSpeciale": 50,
      "vitesse": 90
    }
  }
}
```

#### Créer un nouveau Pokémon

```bash
curl -X POST http://localhost:3000/api/pokemon \
  -H "Content-Type: application/json" \
  -d '{
    "nomFr": "Évoli",
    "numero": 133,
    "types": ["normal"],
    "stats": {
      "pv": 55,
      "attaque": 55,
      "defense": 50,
      "attaqueSpeciale": 45,
      "defenseSpeciale": 65,
      "vitesse": 55
    },
    "weatherEffects": [
      {
        "weatherCondition": "Clear",
        "vitesseModifier": 10
      }
    ]
  }'
```

## 🏗️ Structure du projet

```
pokedex/
├── src/
│   ├── main.ts                 # Point d'entrée
│   ├── app.module.ts           # Module principal
│   ├── pokemon/                # Module Pokémon
│   │   ├── dto/
│   │   ├── schemas/
│   │   ├── pokemon.controller.ts
│   │   ├── pokemon.service.ts
│   │   └── pokemon.module.ts
│   ├── weather/                # Module Météo
│   │   ├── interfaces/
│   │   ├── weather.controller.ts
│   │   ├── weather.service.ts
│   │   └── weather.module.ts
│   └── database/
│       └── seeders/
│           └── pokemon.seeder.ts
├── docker-compose.yml
├── Dockerfile
├── package.json
└── .env
```

## 🔧 Commandes utiles

### Docker

```bash
# Démarrer les services
docker-compose up -d

# Voir les logs
docker-compose logs -f

# Arrêter les services
docker-compose down

# Arrêter et supprimer les volumes (⚠️ efface la base de données)
docker-compose down -v

# Reconstruire l'image
docker-compose up -d --build
```

### Application

```bash
# Accéder au conteneur de l'app
docker-compose exec app sh

# Exécuter le seeder
docker-compose exec app npm run seed

# Voir les logs de l'application
docker-compose logs -f app
```

### Redis (vérifier le cache)

```bash
# Accéder à Redis CLI
docker-compose exec redis redis-cli

# Voir toutes les clés
KEYS *

# Voir une valeur
GET weather:paris

# Vider le cache
FLUSHALL
```

### MongoDB

```bash
# Accéder à MongoDB Shell
docker-compose exec mongo mongosh pokedex

# Voir tous les Pokémon
db.pokemons.find()

# Compter les Pokémon
db.pokemons.countDocuments()
```

## 🌈 Types de Pokémon disponibles

- normal
- feu
- eau
- plante
- electrique
- glace
- combat
- poison
- sol
- vol
- psy
- insecte
- roche
- spectre
- dragon
- tenebres
- acier
- fee

## ☁️ Conditions météo prises en charge

- `Clear` - Temps clair/ensoleillé
- `Rain` - Pluie
- `Snow` - Neige
- `Clouds` - Nuageux
- `Drizzle` - Bruine
- `Thunderstorm` - Orage
- `Mist` / `Fog` - Brouillard

## 📝 Notes importantes

1. **Clé API Météo** : Sans clé API valide, les endpoints météo ne fonctionneront pas. Obtenez-en une gratuitement sur [OpenWeatherMap](https://openweathermap.org/api).

2. **Cache Redis** : Les données météo sont mises en cache pendant 1 heure (3600 secondes) par défaut. Vous pouvez modifier ce délai dans le fichier `.env` (`REDIS_TTL`).

3. **Effets météo** : Les modificateurs de stats sont configurés par Pokémon. Si aucun effet n'est défini pour une condition météo, les stats restent inchangées.

## 🤝 Développement

Pour développer en local sans Docker :

1. Installer les dépendances :

   ```bash
   npm install
   ```

2. Démarrer MongoDB et Redis localement

3. Modifier le fichier `.env` avec vos URLs locales

4. Lancer en mode développement :
   ```bash
   npm run start:dev
   ```

## 📄 Licence

MIT

---

**Fait avec ❤️ et NestJS**
