const express = require('express');
const apiRoutes = require('./routes/api');

const app = express();

app.use(express.json());
app.use('/api', apiRoutes);
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API komik aktif.' });
});

app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Format JSON tidak valid.' });
  }

  return res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
});

module.exports = app;
