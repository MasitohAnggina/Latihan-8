const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// Routing standar REST API
router.get('/', userController.getAllUsers);       // GET semua user
router.get('/:id', userController.getUserById);    // GET user by ID
router.post('/', userController.createUser);       // Tambah user
router.put('/:id', userController.updateUser);     // Update user
router.delete('/:id', userController.deleteUser);  // Hapus user

module.exports = router;