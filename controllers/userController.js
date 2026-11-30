const bcrypt = require('bcrypt');
const { UniqueConstraintError, ValidationError } = require('sequelize');
const { User } = require('../models');

async function register(req, res, next) {
  const { email, password } = req.body;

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

module.exports = { register };
