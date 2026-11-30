const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  getAllComplaints,
  getAllUsers,
  updateComplaintAdmin,
} = require('../controllers/adminController');
const { protect, authorizeAdmin } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorizeAdmin);

router.get('/dashboard', getDashboardStats);
router.get('/complaints', getAllComplaints);
router.get('/users', getAllUsers);
router.put('/complaints/:id', updateComplaintAdmin);

module.exports = router;
