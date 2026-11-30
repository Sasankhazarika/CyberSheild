const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getUserComplaints,
  getComplaintById,
  trackComplaint,
  updateComplaintStatus,
} = require('../controllers/complaintController');
const { protect, authorizeAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');
const { validate, complaintCreateValidation } = require('../middleware/validate');

// Track complaint is public (sanitized response)
router.get('/track/:reference', trackComplaint);

// Protected routes with validation
router.post(
  '/',
  protect,
  upload.array('evidence', 5),
  validate(complaintCreateValidation),
  createComplaint
);
router.get('/', protect, getUserComplaints);
router.get('/:id', protect, getComplaintById);
router.put('/:id/status', protect, authorizeAdmin, updateComplaintStatus);

module.exports = router;
