const { Komik } = require('../models');
const getKomikInput = require('../utils/komikInput');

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

async function create(req, res, next) {
  const input = getKomikInput(req.body);

  if (!input) {
    return res.status(400).json({
      message: 'Judul, deskripsi, dan pengarang wajib diisi.'
    });
  }

  try {
    const comic = await Komik.create(input);
    return res.status(201).json(comic);
  } catch (error) {
    return next(error);
  }
}

async function update(req, res, next) {
  const id = Number(req.params.id);
  const input = getKomikInput(req.body);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: 'ID komik tidak valid.' });
  }

  if (!input) {
    return res.status(400).json({
      message: 'Judul, deskripsi, dan pengarang wajib diisi.'
    });
  }

  try {
    const comic = await Komik.findByPk(id);

    if (!comic) {
      return res.status(404).json({ message: 'Komik tidak ditemukan.' });
    }

    await comic.update(input);
    return res.status(200).json(comic);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: 'ID komik tidak valid.' });
  }

  try {
    const comic = await Komik.findByPk(id);

    if (!comic) {
      return res.status(404).json({ message: 'Komik tidak ditemukan.' });
    }

    await comic.destroy();
    return res.status(200).json({ message: 'Komik berhasil dihapus.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = { getAll, getById, create, update, remove };
