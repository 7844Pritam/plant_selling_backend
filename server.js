import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { connectDB } from './src/config/db.js';
import logger from './src/utils/logger.js';

import authRoutes from './src/routes/auth.js';
import categoryRoutes from './src/routes/categories.js';
import productRoutes from './src/routes/products.js';
import orderRoutes from './src/routes/orders.js';
import adminRoutes from './src/routes/admin.js';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 });
app.use(limiter);

app.get('/', (req, res) => res.json({ ok: true, message: 'Plant backend (ESM) running' }));

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// global error handler
app.use((err, req, res, next) => {
  logger.error(err.stack || err.message || err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 4000;
connectDB().then(() => {
  app.listen(PORT, () => logger.info(`Server started on port ${PORT}`));
}).catch(err => {
  logger.error('Failed to start: ' + (err.message || err));
  process.exit(1);
});
