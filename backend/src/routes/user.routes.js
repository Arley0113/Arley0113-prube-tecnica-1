const { Router } = require('express');
const { login, getAll, getById, create, update, remove } = require('../controllers/user.controller');
const { verifyToken } = require('../middleware/auth.middleware');

const router = Router();

// Rutas públicas
router.post('/login', login);
router.post('/register', create);

// Rutas protegidas (requieren JWT)
router.get('/', verifyToken, getAll);
router.get('/:id', verifyToken, getById);
router.put('/:id', verifyToken, update);
router.delete('/:id', verifyToken, remove);

module.exports = router;
