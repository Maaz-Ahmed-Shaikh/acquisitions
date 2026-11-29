
import jwt from 'jsonwebtoken';
import logger from '#config/logger.js';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is missing from environment variables');
}

const JWT_EXPIRES_IN = '1d';

export const jwttoken = {
  sign: (payload) => {
    try {
      return jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
        algorithm: 'HS256',
      });
    } catch (error) {
      logger.error('Failed to sign JWT', {
        error: error.message,
        stack: error.stack,
      });

      throw new Error('Failed to sign authentication token', {
        cause: error,
      });
    }
  },

  verify: (token) => {
    try {
      return jwt.verify(token, JWT_SECRET, {
        algorithms: ['HS256'],
      });
    } catch (error) {
      logger.error('Failed to verify JWT', {
        error: error.message,
        stack: error.stack,
      });

      throw new Error('Failed to verify authentication token', {
        cause: error,
      });
    }
  },
};
