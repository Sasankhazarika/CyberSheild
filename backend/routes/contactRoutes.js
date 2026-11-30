const express = require('express');
const router = express.Router();
const { submitContact, getAllContacts } = require('../controllers/contactController');
const { protect, authorizeAdmin } = require('../middleware/auth');

router.post('/', submitContact);
router.get('/', protect, authorizeAdmin, getAllContacts);

module.exports = router;
