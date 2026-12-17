require('dotenv').config({ path: process.env.ENV_FILE || '.env' });

module.exports = {
  mongodb: {
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017/festconnect'
  },
  migrationsDir: 'migrations',
  changelogCollectionName: 'schema_migrations',
  lockCollectionName: 'schema_migrations_lock',
  migrationFileExtension: '.js',
  useFileHash: false,
  moduleSystem: 'commonjs'
};
