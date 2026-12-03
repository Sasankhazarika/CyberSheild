const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();


const { seedDatabase } = require('./services/seedService');
const { seedAwarenessAndQuiz } = require('./scripts/seedAwareness');
const connectDB = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const aiRoutes = require('./routes/aiRoutes');
const adminRoutes = require('./routes/adminRoutes');
const awarenessRoutes = require('./routes/awarenessRoutes');
const contactRoutes = require('./routes/contactRoutes');
const evidenceRoutes = require('./routes/evidenceRoutes');
const scamRoutes = require('./routes/scamRoutes');

const app = express();

// Trust Render / reverse-proxy headers for rate limiting and IP detection
app.set('trust proxy', 1);

// Security HTTP headers
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// CORS configuration (supports comma-separated CORS_ORIGIN, production frontend, and *.onrender.com)
const defaultOrigins =
  'http://localhost:5173,http://localhost:5174,https://cybershield-frontend-c88m.onrender.com';
const rawOrigins = process.env.CORS_ORIGIN
  ? `${process.env.CORS_ORIGIN},${defaultOrigins}`
  : defaultOrigins;
const allowedOrigins = rawOrigins
  .split(',')
  .map((o) => o.trim().replace(/\/$/, ''))
  .filter(Boolean)
  .map((o) => (o.startsWith('http://') || o.startsWith('https://') ? o : `https://${o}`));

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin) || origin.endsWith('.onrender.com')) {
        return callback(null, true);
      }
      return callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
  })
);

// Rate limiting (100 requests per 15 minutes per IP)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

// Body parser
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Static uploads folder for serving evidence preview
// Removed public static serving of uploads for security

// Root welcome endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'CyberShield API is running',
    status: 'online',
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/awareness', awarenessRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/scam', scamRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'online',
    portal: 'CyberShield – Cybercrime Complaint & FIR Assistance Portal',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
  });
});

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

// Central Error Handler Middleware
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);


const PORT = process.env.PORT || 5001;

// Start server after ensuring DB connection


(async () => {
  // Connect to MongoDB Atlas first
  await connectDB();

  // Idempotently ensure awareness knowledge base & quiz bank are populated (preserves admin-edited articles)
  seedAwarenessAndQuiz({ log: true }).catch((err) => {
    console.error('Awareness seed warning:', err.message);
  });

  // Then start the Express server
  app.listen(PORT, () => {
    console.log('====================================================');
    console.log(`🛡️  CyberShield Backend Server active on port ${PORT}`);
    console.log(`API Health: http://localhost:${PORT}/api/health`);
    console.log('====================================================');
  });
})();
