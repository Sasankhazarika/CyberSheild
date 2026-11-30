const express = require('express');
const router = express.Router();
const {
  getAllAwareness,
  createAwareness,
  deleteAwareness,
} = require('../controllers/awarenessController');
const { protect, authorizeAdmin } = require('../middleware/auth');

router.get('/', getAllAwareness);
router.post('/', protect, authorizeAdmin, createAwareness);
router.delete('/:id', protect, authorizeAdmin, deleteAwareness);

module.exports = router;
