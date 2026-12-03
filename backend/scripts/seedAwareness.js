const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');
const Awareness = require('../models/Awareness');
const QuizQuestion = require('../models/QuizQuestion');
const awarenessArticles = require('../data/awarenessArticles');
const quizQuestions = require('../data/quizQuestions');

/**
 * Idempotently seeds awareness articles and quiz questions into MongoDB.
 * - Never drops collections or deletes existing users/records.
 * - Skips updating articles marked adminEdited: true so admin edits are preserved across deploys.
 */
const seedAwarenessAndQuiz = async ({ log = true } = {}) => {
  let insertedArticles = 0;
  let updatedArticles = 0;
  let skippedAdminEdited = 0;

  for (const item of awarenessArticles) {
    const existing = await Awareness.findOne({ slug: item.slug });
    if (!existing) {
      await Awareness.create({
        ...item,
        published: true,
        adminEdited: false,
        publishedAt: new Date(),
        lastReviewedAt: new Date(),
      });
      insertedArticles += 1;
    } else if (!existing.adminEdited) {
      // Backfill missing rich fields (like hi translations, scenario, officialResources) without wiping views/bookmarks
      existing.title = item.title;
      existing.description = item.description;
      existing.category = item.category;
      existing.content = item.content;
      existing.scenario = item.scenario;
      existing.warningSigns = item.warningSigns;
      existing.preventionMethods = item.preventionMethods;
      existing.immediateActions = item.immediateActions;
      existing.tips = item.tips;
      existing.dos = item.dos;
      existing.donts = item.donts;
      existing.officialResources = item.officialResources;
      existing.readTime = item.readTime;
      existing.riskLevel = item.riskLevel;
      existing.icon = item.icon;
      existing.thumbnail = item.thumbnail;
      existing.featured = item.featured;
      existing.hi = item.hi;
      existing.lastReviewedAt = new Date();
      await existing.save();
      updatedArticles += 1;
    } else {
      skippedAdminEdited += 1;
    }
  }

  let insertedQuestions = 0;
  for (const q of quizQuestions) {
    const existingQ = await QuizQuestion.findOne({ question: q.question });
    if (!existingQ) {
      await QuizQuestion.create(q);
      insertedQuestions += 1;
    }
  }

  const totalArticles = await Awareness.countDocuments({ published: true });
  const totalQuestions = await QuizQuestion.countDocuments({ published: true });

  if (log) {
    console.log(
      `✅ Awareness Seed: inserted=${insertedArticles}, updated=${updatedArticles}, preservedAdmin=${skippedAdminEdited}, totalPublished=${totalArticles}`
    );
    console.log(
      `✅ Quiz Seed: inserted=${insertedQuestions}, totalPublished=${totalQuestions}`
    );
  }

  return {
    insertedArticles,
    updatedArticles,
    skippedAdminEdited,
    totalArticles,
    insertedQuestions,
    totalQuestions,
  };
};

// Allow running directly via: node backend/scripts/seedAwareness.js
if (require.main === module) {
  dotenv.config({ path: path.join(__dirname, '../.env') });
  (async () => {
    try {
      const connectDB = require('../config/db');
      await connectDB();
      await seedAwarenessAndQuiz({ log: true });
      await mongoose.disconnect();
      process.exit(0);
    } catch (err) {
      console.error('❌ Awareness seed failed:', err);
      process.exit(1);
    }
  })();
}

module.exports = { seedAwarenessAndQuiz };
