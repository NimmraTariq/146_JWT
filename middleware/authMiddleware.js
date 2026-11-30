const jwt = require('jsonwebtoken');
const getJwtConfig = require('../config/jwt');

function authMiddleware(req, res, next) {
  const authorization = req.get('authorization') || '';
  const [scheme, token] = authorization.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Token tidak ditemukan.' });
  }

  try {
    req.user = jwt.verify(token, getJwtConfig().secret);
    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({ message: 'Token tidak valid.' });
    }

    throw error;
  }
}

module.exports = authMiddleware;
