const { Sequelize } = require('sequelize');
const configurations = require('./config');

const environment = process.env.NODE_ENV || 'development';
const databaseConfig = configurations[environment];

if (!databaseConfig) {
  throw new Error(`Unsupported NODE_ENV: ${environment}`);
}

const sequelize = new Sequelize(
  databaseConfig.database,
  databaseConfig.username,
  databaseConfig.password,
  {
    host: databaseConfig.host,
    port: databaseConfig.port,
    dialect: databaseConfig.dialect,
    logging: databaseConfig.logging
  }
);

module.exports = sequelize;
