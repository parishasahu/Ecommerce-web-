const dotenv = require('dotenv');
dotenv.config();

// ── Validate required environment variables ──
const requiredEnvVars = [
  'MONGO_URI',
  'JWT_SECRET',
  'AWS_ACCESS_KEY_ID',
  'AWS_SECRET_ACCESS_KEY',
  'AWS_REGION',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET'
];

const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  console.error(`❌ FATAL: Missing required environment variables: ${missingEnvVars.join(', ')}`);
  process.exit(1);
}

console.log('✅ All required environment variables validated');

const express = require('express');
const cors    = require('cors');
const helmet    = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

connectDB();

// ── Security Middleware ──

// 1. Helmet — adds security headers automatically
app.use(helmet());

// 2. Rate limiting — max 100 requests per 15 minutes per IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max:      100,
  message:  { message: 'Too many requests — please try again after 15 minutes' }
});
app.use('/api/', limiter);

// 3. Stricter limit for auth routes — prevent brute force login
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max:      10,              // only 10 login attempts per 15 mins
  message:  { message: 'Too many login attempts — please try again after 15 minutes' }
});
app.use('/api/auth/login',  authLimiter);
app.use('/api/auth/signup', authLimiter);
// ── Standard Middleware ──
//app.use(cors());
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5176'],
  credentials: true
}));
app.use(express.json()); // never remove this line 


// ── Routes ──
app.use('/api/auth', require('./routes/authRoutes')); // 👈 new line
app.use('/api/products', require('./routes/productRoutes')); // 👈 new
app.use('/api/categories', require('./routes/categoryRoutes')); // 👈 new
app.use('/api/cart',     require('./routes/cartRoutes'));     // 👈 new
app.use('/api/orders',   require('./routes/orderRoutes'));  // 👈 new
app.use('/api/users',      require('./routes/userRoutes'));      // 👈 new
app.use('/api/wishlist',   require('./routes/wishlistRoutes')); // 👈 new
app.use('/api/admin',      require('./routes/adminRoutes'));    // 👈 new
app.use('/api/upload',     require('./routes/uploadRoutes')); // 👈 new
app.use('/api/ai',       require('./routes/aiRoutes'));     // 👈 new

app.get('/', (req, res) => {
  res.json({
     message: 'Ecommerce API is running!',
    version: '1.0.0',
    endpoints: {
      auth:       '/api/auth',
      products:   '/api/products',
      categories: '/api/categories',
      cart:       '/api/cart',
      orders:     '/api/orders',
      users:      '/api/users',
      wishlist:   '/api/wishlist',
      admin:      '/api/admin',
      upload:     '/api/upload',
      ai:         '/api/ai'
    }
   });
});

// ── Error Handling — must be LAST ──
app.use(notFound);      // catches unknown routes
app.use(errorHandler);  // catches all errors

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});