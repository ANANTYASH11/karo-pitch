/**
 * Karo Pitch - Backend Server
 * Express.js server with MongoDB integration for handling applications
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet({
  contentSecurityPolicy: false,
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

// Serve static files
app.use(express.static(path.join(__dirname)));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/karopitch';

// Try to connect to MongoDB
mongoose.connect(MONGODB_URI)
.then(() => {
  console.log('✅ Connected to MongoDB successfully!');
  console.log('📊 Database:', mongoose.connection.name);
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  console.log('');
  console.log('⚠️  Running in DEMO MODE - applications will be logged to console');
  console.log('');
  console.log('📋 To connect to MongoDB Atlas (FREE):');
  console.log('   1. Go to https://www.mongodb.com/atlas');
  console.log('   2. Create a free M0 cluster');
  console.log('   3. Get your connection string');
  console.log('   4. Update MONGODB_URI in .env file');
  console.log('   5. Restart the server');
  console.log('');
});

// Handle MongoDB connection events
mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB reconnected');
});

// Application Schema
const applicationSchema = new mongoose.Schema({
  founderName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  startupName: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    enum: ['d2c', 'consumer', 'msme', 'saas', 'manufacturing', 'bharat', 'other']
  },
  stage: {
    type: String,
    required: true,
    enum: ['idea', 'mvp', 'early-revenue', 'growth']
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  funding: {
    type: String,
    trim: true
  },
  pitch: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  website: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const Application = mongoose.model('Application', applicationSchema);

// Contact Schema
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  subject: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['general', 'partnership', 'investor'],
    default: 'general'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Contact = mongoose.model('Contact', contactSchema);

// API Routes

// Submit new application
app.post('/api/applications', async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (mongoose.connection.readyState !== 1) {
      // Log to console if no database
      console.log('📝 Application received (no DB):', JSON.stringify(req.body, null, 2));
      return res.status(201).json({
        success: true,
        message: 'Application submitted successfully! (Demo mode)',
        data: {
          id: 'demo-' + Date.now(),
          startupName: req.body.startupName,
          status: 'pending'
        }
      });
    }

    const application = new Application(req.body);
    await application.save();
    
    console.log('📝 New application saved:', application.startupName, '| ID:', application._id);
    
    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      data: {
        id: application._id,
        startupName: application.startupName,
        status: application.status
      }
    });
  } catch (error) {
    console.error('Application submission error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all applications (admin endpoint)
app.get('/api/applications', async (req, res) => {
  try {
    const { status, category, page = 1, limit = 10 } = req.query;
    
    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;
    
    const applications = await Application.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    
    const total = await Application.countDocuments(query);
    
    res.json({
      success: true,
      data: applications,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single application
app.get('/api/applications/:id', async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    
    if (!application) {
      return res.status(404).json({
        success: false,
        error: 'Application not found'
      });
    }
    
    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Update application status
app.patch('/api/applications/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );
    
    if (!application) {
      return res.status(404).json({
        success: false,
        error: 'Application not found'
      });
    }
    
    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Submit contact form
app.post('/api/contact', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    
    console.log('📧 New contact message from:', contact.email);
    
    res.status(201).json({
      success: true,
      message: 'Message sent successfully!'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get stats (for dashboard)
app.get('/api/stats', async (req, res) => {
  try {
    const totalApplications = await Application.countDocuments();
    const pendingApplications = await Application.countDocuments({ status: 'pending' });
    const shortlistedApplications = await Application.countDocuments({ status: 'shortlisted' });
    
    const categoryCounts = await Application.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    
    const stageCounts = await Application.aggregate([
      { $group: { _id: '$stage', count: { $sum: 1 } } }
    ]);
    
    res.json({
      success: true,
      data: {
        total: totalApplications,
        pending: pendingApplications,
        shortlisted: shortlistedApplications,
        byCategory: categoryCounts,
        byStage: stageCounts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Serve index.html for all other routes (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
  🚀 Karo Pitch Server Running!
  ────────────────────────────
  🌐 Local:    http://localhost:${PORT}
  📡 API:      http://localhost:${PORT}/api
  📊 Health:   http://localhost:${PORT}/api/health
  ────────────────────────────
  `);
});