const { Komik } = require('../models');

async function getAll(req, res, next) {
  try {
    const comics = await Komik.findAll({ order: [['id', 'ASC']] });
    return res.status(200).json(comics);
  } catch (error) {
    return next(error);
  }
}

async function getById(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: 'ID komik tidak valid.' });
  }

  try {
    const comic = await Komik.findByPk(id);

    if (!comic) {
      return res.status(404).json({ message: 'Komik tidak ditemukan.' });
    }

    return res.status(200).json(comic);
  } catch (error) {
    return next(error);
  }
}

module.exports = { getAll, getById };
