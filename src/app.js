import express from 'express';
import logger from '#config/logger.js';
import helmet from 'helmet';
import morgan from 'morgan';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import securityMiddleware from './middleware/security.middleware.js';
import authRoutes from '#routes/auth.routes.js';
import usersRoutes from '#routes/users.routes.js';

const app = express();

// Security middleware
app.use(helmet());

// CORS middleware (credentials so browser clients can send the auth cookie)
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Morgan HTTP request logger
app.use(
  morgan('combined', {
    stream: {
      write: message => logger.info(message.trim()),
    },
  })
);

// Cookie parser middleware
app.use(cookieParser());

// Home route
app.get('/', (req, res) => {
  logger.info('Hello from Acquisitions!');
  res.status(200).send('Hello from Acquisitions!');
});

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API status route
app.get('/api', (req, res) => {
  res.status(200).json({
    message: 'Acquisitions API is running!',
  });
});

// Apply Arcjet security middleware to authentication routes
app.use('/api/auth', securityMiddleware, authRoutes);

// Authenticated user management routes
app.use('/api/users', securityMiddleware, usersRoutes);

export default app;
