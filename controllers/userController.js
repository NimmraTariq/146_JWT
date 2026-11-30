const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { UniqueConstraintError, ValidationError } = require('sequelize');
const getJwtConfig = require('../config/jwt');
const { User } = require('../models');

async function register(req, res, next) {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return res.status(400).json({ message: 'Email dan password wajib diisi.' });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ where: { email: normalizedEmail } });

    if (existingUser) {
      return res.status(409).json({ message: 'Email sudah terdaftar.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ email: normalizedEmail, passwordHash });

    return res.status(201).json({
      message: 'Registrasi berhasil.',
      user: {
        id: user.id,
        email: user.email
      }
    });
  } catch (error) {
    if (error instanceof UniqueConstraintError) {
      return res.status(409).json({ message: 'Email sudah terdaftar.' });
    }

    if (error instanceof ValidationError) {
      return res.status(400).json({ message: 'Data pengguna tidak valid.' });
    }

    return next(error);
  }
}

async function login(req, res, next) {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
    return res.status(400).json({ message: 'Email dan password wajib diisi.' });
  }

  try {
    const user = await User.findOne({
      where: { email: email.trim().toLowerCase() }
    });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Email atau password salah.' });
    }

    const { secret, expiresIn } = getJwtConfig();
    const token = jwt.sign({ userId: user.id }, secret, { expiresIn });

    return res.status(200).json({
      message: 'Login berhasil.',
      token
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { register, login };
