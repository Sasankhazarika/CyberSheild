const express = require('express');
const router = express.Router();
const {
  getAllAwareness,
  getAwarenessArticle,
  getAdminAwareness,
  createAwareness,
  updateAwareness,
  togglePublishAwareness,
  deleteAwareness,
  getUserBookmarks,
  toggleBookmark,
  getQuizQuestions,
  submitQuizResult,
  getQuizResults,
  getAdminQuizQuestions,
  createQuizQuestion,
  deleteQuizQuestion,
} = require('../controllers/awarenessController');
const { protect, authorizeAdmin } = require('../middleware/auth');

// Specific routes MUST come before /:slugOrId
router.get('/quiz/questions', getQuizQuestions);
router.post('/quiz/submit', protect, submitQuizResult);
router.get('/quiz/results', protect, getQuizResults);

router.get('/user/bookmarks', protect, getUserBookmarks);

router.get('/admin/all', protect, authorizeAdmin, getAdminAwareness);
router.get('/admin/quiz', protect, authorizeAdmin, getAdminQuizQuestions);
router.post('/admin/quiz', protect, authorizeAdmin, createQuizQuestion);
router.delete('/admin/quiz/:id', protect, authorizeAdmin, deleteQuizQuestion);

router.get('/', getAllAwareness);
router.post('/', protect, authorizeAdmin, createAwareness);
router.put('/:id', protect, authorizeAdmin, updateAwareness);
router.patch('/:id/publish', protect, authorizeAdmin, togglePublishAwareness);
router.delete('/:id', protect, authorizeAdmin, deleteAwareness);
router.post('/:id/bookmark', protect, toggleBookmark);

router.get('/:slugOrId', getAwarenessArticle);

module.exports = router;
