require('dotenv').config();

const app = require('./app');
const { sequelize } = require('./models');

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('Koneksi database berhasil.');

    const port = Number(process.env.PORT || 3000);
    app.listen(port, () => {
      console.log(`Server berjalan pada port ${port}.`);
    });
  } catch (error) {
    console.error('Gagal menjalankan server:', error);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  startServer();
}

module.exports = startServer;
