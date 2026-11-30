const sequelize = require('../config/db');
const Komik = require('./komik');
const User = require('./user');

module.exports = {
  sequelize,
  Komik,
  User
};
