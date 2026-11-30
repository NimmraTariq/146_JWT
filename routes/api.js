const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const komikController = require('../controllers/komikController');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/register', userController.register);
router.post('/login', userController.login);

router.get('/komik', komikController.getAll);
router.get('/komik/:id', komikController.getById);
router.post('/komik', authMiddleware, komikController.create);
router.put('/komik/:id', authMiddleware, komikController.update);
router.delete('/komik/:id', authMiddleware, komikController.remove);

module.exports = router;
