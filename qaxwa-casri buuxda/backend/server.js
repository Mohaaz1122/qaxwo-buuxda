import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
dotenv.config();

// Import database (triggers table creation + seeding)
import './database.js';

// Import routes
import authRoutes from './routes/auth.js';
import menuRoutes from './routes/menu.js';
import orderRoutes from './routes/orders.js';
import newsletterRoutes from './routes/newsletter.js';
import chatRoutes from './routes/chat.js';

const app = express();
const PORT = process.env.PORT || 3001;

// ──────────────────────────────────────────────
// Middleware
// ──────────────────────────────────────────────

// CORS - frontend port 3000 u oggolow
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:5173'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  credentials: true
}));

// JSON body parser
app.use(express.json({ limit: '10mb' }));

// Request logging
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString('so-SO');
  console.log(`☕ [${timestamp}] ${req.method} ${req.path}`);
  next();
});

// ──────────────────────────────────────────────
// Routes
// ──────────────────────────────────────────────

app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Qaxwa Casri backend waa shaqeynayaa! ☕',
    timestamp: new Date().toISOString()
  });
});

// ──────────────────────────────────────────────
// Error Handling
// ──────────────────────────────────────────────

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route '${req.path}' lama helin.`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err);
  res.status(500).json({
    success: false,
    message: 'Cillad gudaha ah ayaa dhacday. Fadlan la xiriir admin-ka.'
  });
});

// ──────────────────────────────────────────────
// Start Server
// ──────────────────────────────────────────────

app.listen(PORT, () => {
  console.log('');
  console.log('  ☕ ═══════════════════════════════════════');
  console.log('  ☕  QAXWA CASRI — Backend Server');
  console.log(`  ☕  Port: ${PORT}`);
  console.log(`  ☕  URL:  http://localhost:${PORT}`);
  console.log('  ☕  Status: Shaqeynayaa!');
  console.log('  ☕ ═══════════════════════════════════════');
  console.log('');
});
