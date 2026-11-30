const Awareness = require('../models/Awareness');

// @desc    Get all cybercrime awareness guides
// @route   GET /api/awareness
// @access  Public
exports.getAllAwareness = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category && category !== 'all' ? { category } : {};

    const articles = await Awareness.find(filter).sort({ createdAt: -1 });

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

// @desc    Create new awareness article
// @route   POST /api/awareness
// @access  Private (Admin only)
exports.createAwareness = async (req, res) => {
  try {
    const { title, description, category, content, tips, dos, donts, readTime, icon } = req.body;

    if (!title || !description || !category || !content) {
      return res.status(400).json({
        success: false,
        message: 'Title, description, category, and content are required',
      });
    }

    const article = await Awareness.create({
      title,
      description,
      category,
      content,
      tips: tips || [],
      dos: dos || [],
      donts: donts || [],
      readTime: readTime || '4 min read',
      icon: icon || 'ShieldAlert',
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
