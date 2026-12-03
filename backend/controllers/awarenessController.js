const mongoose = require('mongoose');
const Awareness = require('../models/Awareness');
const QuizQuestion = require('../models/QuizQuestion');
const QuizResult = require('../models/QuizResult');
const User = require('../models/User');
const { sanitizePlainText, sanitizeStringArray, slugify } = require('../utils/sanitize');

const ALLOWED_CATEGORIES = [
  'Financial Security',
  'Phishing & Scams',
  'Social Media Safety',
  'Device & Password',
  'Identity Protection',
  'Legal & Rights',
];

const ALLOWED_RISK_LEVELS = ['Low', 'Medium', 'High', 'Critical'];

// @desc    Get all published cybercrime awareness guides (supports category, search, featured)
// @route   GET /api/awareness
// @access  Public
exports.getAllAwareness = async (req, res) => {
  try {
    const { category, search, featured } = req.query;
    const filter = { published: { $ne: false } };

    if (category && category !== 'all' && category !== 'All') {
      filter.category = category;
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { content: regex },
        { 'hi.title': regex },
        { 'hi.description': regex },
      ];
    }

    const articles = await Awareness.find(filter).sort({ featured: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: articles.length,
      articles,
    });
  } catch (error) {
    console.error('Get awareness error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving awareness guides',
    });
  }
};

// @desc    Get single awareness article by slug or ID + related articles
// @route   GET /api/awareness/:slugOrId
// @access  Public
exports.getAwarenessArticle = async (req, res) => {
  try {
    const { slugOrId } = req.params;
    const query = mongoose.Types.ObjectId.isValid(slugOrId)
      ? { $or: [{ _id: slugOrId }, { slug: slugOrId.toLowerCase() }], published: { $ne: false } }
      : { slug: slugOrId.toLowerCase(), published: { $ne: false } };

    const article = await Awareness.findOneAndUpdate(
      query,
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!article) {
      return res.status(404).json({
        success: false,
        message: 'Awareness article not found',
      });
    }

    const relatedArticles = await Awareness.find({
      category: article.category,
      _id: { $ne: article._id },
      published: { $ne: false },
    })
      .sort({ featured: -1, views: -1 })
      .limit(3)
      .select('title slug description category readTime riskLevel thumbnail icon hi');

    res.status(200).json({
      success: true,
      article,
      relatedArticles,
    });
  } catch (error) {
    console.error('Get awareness article error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving awareness article',
    });
  }
};

// @desc    Get all awareness articles for Admin (including unpublished & engagement stats)
// @route   GET /api/awareness/admin/all
// @access  Private (Admin only)
exports.getAdminAwareness = async (req, res) => {
  try {
    const articles = await Awareness.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: articles.length,
      articles,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving admin articles' });
  }
};

// @desc    Create new awareness article (sanitized)
// @route   POST /api/awareness
// @access  Private (Admin only)
exports.createAwareness = async (req, res) => {
  try {
    const title = sanitizePlainText(req.body.title);
    const description = sanitizePlainText(req.body.description);
    const category = sanitizePlainText(req.body.category);
    const content = sanitizePlainText(req.body.content);

    if (!title || !description || !category || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, category, and content are required',
      });
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid awareness category',
      });
    }

    const riskLevel = ALLOWED_RISK_LEVELS.includes(req.body.riskLevel)
      ? req.body.riskLevel
      : 'High';

    let baseSlug = slugify(req.body.slug || title) || `article-${Date.now()}`;
    const existingSlug = await Awareness.findOne({ slug: baseSlug });
    if (existingSlug) {
      baseSlug = `${baseSlug}-${Date.now().toString().slice(-5)}`;
    }

    const article = await Awareness.create({
      title,
      slug: baseSlug,
      description,
      category,
      content,
      scenario: sanitizePlainText(req.body.scenario || ''),
      warningSigns: sanitizeStringArray(req.body.warningSigns),
      preventionMethods: sanitizeStringArray(req.body.preventionMethods),
      immediateActions: sanitizeStringArray(req.body.immediateActions),
      tips: sanitizeStringArray(req.body.tips),
      dos: sanitizeStringArray(req.body.dos),
      donts: sanitizeStringArray(req.body.donts),
      readTime: sanitizePlainText(req.body.readTime) || '4 min read',
      riskLevel,
      icon: sanitizePlainText(req.body.icon) || 'ShieldAlert',
      featured: Boolean(req.body.featured),
      published: req.body.published !== undefined ? Boolean(req.body.published) : true,
      adminEdited: true,
      publishedAt: new Date(),
      lastReviewedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Awareness article created successfully',
      article,
    });
  } catch (error) {
    console.error('Create awareness error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error creating awareness article',
    });
  }
};

// @desc    Update awareness article (sanitized, sets adminEdited=true)
// @route   PUT /api/awareness/:id
// @access  Private (Admin only)
exports.updateAwareness = async (req, res) => {
  try {
    const article = await Awareness.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    if (req.body.title) article.title = sanitizePlainText(req.body.title);
    if (req.body.description) article.description = sanitizePlainText(req.body.description);
    if (req.body.content) article.content = sanitizePlainText(req.body.content);
    if (req.body.scenario !== undefined) article.scenario = sanitizePlainText(req.body.scenario);
    if (req.body.category && ALLOWED_CATEGORIES.includes(req.body.category)) {
      article.category = req.body.category;
    }
    if (req.body.riskLevel && ALLOWED_RISK_LEVELS.includes(req.body.riskLevel)) {
      article.riskLevel = req.body.riskLevel;
    }
    if (req.body.readTime) article.readTime = sanitizePlainText(req.body.readTime);
    if (Array.isArray(req.body.warningSigns)) {
      article.warningSigns = sanitizeStringArray(req.body.warningSigns);
    }
    if (Array.isArray(req.body.preventionMethods)) {
      article.preventionMethods = sanitizeStringArray(req.body.preventionMethods);
    }
    if (Array.isArray(req.body.immediateActions)) {
      article.immediateActions = sanitizeStringArray(req.body.immediateActions);
    }
    if (Array.isArray(req.body.tips)) article.tips = sanitizeStringArray(req.body.tips);
    if (req.body.featured !== undefined) article.featured = Boolean(req.body.featured);
    if (req.body.published !== undefined) article.published = Boolean(req.body.published);

    article.adminEdited = true;
    article.lastReviewedAt = new Date();
    await article.save();

    res.status(200).json({
      success: true,
      message: 'Awareness article updated successfully',
      article,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Toggle publish status of an awareness article
// @route   PATCH /api/awareness/:id/publish
// @access  Private (Admin only)
exports.togglePublishAwareness = async (req, res) => {
  try {
    const article = await Awareness.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    article.published =
      req.body.published !== undefined ? Boolean(req.body.published) : !article.published;
    article.adminEdited = true;
    article.lastReviewedAt = new Date();
    await article.save();

    res.status(200).json({
      success: true,
      message: article.published ? 'Article published' : 'Article unpublished',
      article,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete awareness article
// @route   DELETE /api/awareness/:id
// @access  Private (Admin only)
exports.deleteAwareness = async (req, res) => {
  try {
    const article = await Awareness.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    await article.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Article removed successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user's bookmarked articles
// @route   GET /api/awareness/user/bookmarks
// @access  Private
exports.getUserBookmarks = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'bookmarkedArticles',
      match: { published: { $ne: false } },
      select: 'title slug description category readTime riskLevel thumbnail icon hi',
    });

    const bookmarks = user?.bookmarkedArticles || [];
    res.status(200).json({
      success: true,
      bookmarks,
      bookmarkIds: bookmarks.map((b) => b._id.toString()),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load bookmarks' });
  }
};

// @desc    Toggle bookmark on an awareness article
// @route   POST /api/awareness/:id/bookmark
// @access  Private
exports.toggleBookmark = async (req, res) => {
  try {
    const article = await Awareness.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Article not found' });
    }

    const user = await User.findById(req.user._id);
    const existingIdx = (user.bookmarkedArticles || []).findIndex(
      (id) => id.toString() === article._id.toString()
    );

    let bookmarked = false;
    if (existingIdx >= 0) {
      user.bookmarkedArticles.splice(existingIdx, 1);
      article.bookmarksCount = Math.max(0, (article.bookmarksCount || 0) - 1);
      bookmarked = false;
    } else {
      user.bookmarkedArticles.push(article._id);
      article.bookmarksCount = (article.bookmarksCount || 0) + 1;
      bookmarked = true;
    }

    await user.save({ validateBeforeSave: false });
    await article.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      bookmarked,
      bookmarksCount: article.bookmarksCount,
      bookmarkIds: user.bookmarkedArticles.map((id) => id.toString()),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update bookmark' });
  }
};

// @desc    Get randomized cybersecurity quiz questions
// @route   GET /api/awareness/quiz/questions
// @access  Public
exports.getQuizQuestions = async (req, res) => {
  try {
    const requestedCount = Math.min(Math.max(Number(req.query.count) || 10, 5), 30);
    const allPublished = await QuizQuestion.find({ published: { $ne: false } }).lean();

    // Fisher-Yates shuffle
    const shuffled = [...allPublished];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    const questions = shuffled.slice(0, requestedCount);

    res.status(200).json({
      success: true,
      totalBank: allPublished.length,
      count: questions.length,
      questions,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load quiz questions' });
  }
};

// @desc    Save authenticated user's quiz result
// @route   POST /api/awareness/quiz/submit
// @access  Private
exports.submitQuizResult = async (req, res) => {
  try {
    const score = Number(req.body.score);
    const totalQuestions = Number(req.body.totalQuestions);

    if (!Number.isFinite(score) || !Number.isFinite(totalQuestions) || totalQuestions <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid quiz score payload' });
    }

    const percentage = Math.round((score / totalQuestions) * 100);
    const awarenessLevel =
      percentage >= 85
        ? 'Cyber Guardian'
        : percentage >= 60
        ? 'Cyber Aware'
        : 'Needs Practice';

    const result = await QuizResult.create({
      userId: req.user._id,
      score,
      totalQuestions,
      percentage,
      awarenessLevel,
    });

    res.status(201).json({
      success: true,
      result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to save quiz result' });
  }
};

// @desc    Get authenticated user's saved quiz history
// @route   GET /api/awareness/quiz/results
// @access  Private
exports.getQuizResults = async (req, res) => {
  try {
    const results = await QuizResult.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      results,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load quiz history' });
  }
};

// @desc    Admin: get all quiz questions
// @route   GET /api/awareness/admin/quiz
// @access  Private (Admin only)
exports.getAdminQuizQuestions = async (req, res) => {
  try {
    const questions = await QuizQuestion.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: questions.length, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load quiz bank' });
  }
};

// @desc    Admin: create quiz question (sanitized)
// @route   POST /api/awareness/admin/quiz
// @access  Private (Admin only)
exports.createQuizQuestion = async (req, res) => {
  try {
    const question = sanitizePlainText(req.body.question);
    const options = sanitizeStringArray(req.body.options);
    const explanation = sanitizePlainText(req.body.explanation);
    const correctIndex = Number(req.body.correctIndex);

    if (!question || options.length < 2 || !explanation || !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= options.length) {
      return res.status(400).json({
        success: false,
        message: 'Valid question, at least 2 options, correctIndex, and explanation are required',
      });
    }

    const created = await QuizQuestion.create({
      question,
      questionHi: sanitizePlainText(req.body.questionHi || ''),
      options,
      optionsHi: sanitizeStringArray(req.body.optionsHi),
      correctIndex,
      explanation,
      explanationHi: sanitizePlainText(req.body.explanationHi || ''),
      category: ALLOWED_CATEGORIES.includes(req.body.category) ? req.body.category : 'General',
      published: true,
    });

    res.status(201).json({ success: true, question: created });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin: delete quiz question
// @route   DELETE /api/awareness/admin/quiz/:id
// @access  Private (Admin only)
exports.deleteQuizQuestion = async (req, res) => {
  try {
    const q = await QuizQuestion.findById(req.params.id);
    if (!q) {
      return res.status(404).json({ success: false, message: 'Quiz question not found' });
    }
    await q.deleteOne();
    res.status(200).json({ success: true, message: 'Quiz question deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
