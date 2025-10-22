// Script d'initialisation MongoDB pour créer l'utilisateur de l'application
// Les variables d'environnement sont injectées par MongoDB lors de l'initialisation

// Récupérer les variables d'environnement depuis le processus
const appUser = process.env.MONGO_INITDB_ROOT_USERNAME || 'done-testing';
const appPassword = process.env.MONGO_INITDB_ROOT_PASSWORD || 'password-1234';
const dbName = process.env.MONGO_INITDB_DATABASE || 'pokedex';

db = db.getSiblingDB(dbName);

// Créer l'utilisateur de l'application
db.createUser({
  user: appUser,
  pwd: appPassword,
  roles: [
    {
      role: 'readWrite',
      db: dbName,
    },
  ],
});

print(`User ${appUser} created successfully for database ${dbName}`);
