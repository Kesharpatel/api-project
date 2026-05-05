const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  uploadProfile
} = require('../controllers/userController');
const protect = require('../middleware/auth');
const upload = require('../middleware/upload');

// ✅ GET /api/users
router.get('/', getAllUsers);

// ✅ POST /api/users/upload-profile (Protected + Multer)
router.post('/upload-profile', protect, upload.single('image'), uploadProfile);

// ✅ GET /api/users/:id
router.get('/:id', getUserById);

// ✅ PUT /api/users/:id (Protected)
router.put('/:id', protect, updateUser);

// ✅ DELETE /api/users/:id (Protected)
router.delete('/:id', protect, deleteUser);

module.exports = router;