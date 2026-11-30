require('dotenv').config();

function getJwtConfig() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET must be set in the environment.');
  }

  return {
    secret,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d'
  };
}

module.exports = getJwtConfig;
