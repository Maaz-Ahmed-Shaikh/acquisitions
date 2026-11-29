
import aj from '#config/arcjet.js';
import logger from '#config/logger.js';
import { slidingWindow } from '@arcjet/node';

const securityMiddleware = async (req, res, next) => {
  try {
    // Get user role (default: guest)
    const role = req.user?.role || 'guest';

    let limit;
    let message;

    // Role-based rate limiting
    switch (role) {
      case 'admin':
        limit = 20;
        message = 'Admin request limit exceeded (20 per minute). Slow down.';
        break;

      case 'user':
        limit = 10;
        message = 'User request limit exceeded (10 per minute). Slow down.';
        break;

      default:
        limit = 5;
        message = 'Guest request limit exceeded (5 per minute). Slow down.';
        break;
    }

    // Configure rate limiting
    const client = aj.withRule(
      slidingWindow({
        mode: 'LIVE',
        interval: '1m',
        max: limit,
        name: `${role}-rate-limit`,
      })
    );

    // Protect incoming request
    const decision = await client.protect(req);

    // Handle Arcjet errors
    if (decision.isErrored()) {
      logger.error('Arcjet protection error', {
        reason: decision.reason,
        path: req.path,
      });

      return res.status(503).json({
        error: 'Service Unavailable',
        message: 'Security service is temporarily unavailable',
      });
    }

    // Handle denied requests
    if (decision.isDenied()) {

      // Block bots
      if (decision.reason.isBot()) {
        logger.warn('Bot request blocked', {
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          path: req.path,
        });

        return res.status(403).json({
          error: 'Forbidden',
          message: 'Automated requests are not allowed',
        });
      }

      // Block suspicious requests
      if (decision.reason.isShield()) {
        logger.warn('Shield blocked request', {
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          path: req.path,
          method: req.method,
        });

        return res.status(403).json({
          error: 'Forbidden',
          message: 'Request blocked by security policy',
        });
      }

      // Handle rate limiting
      if (decision.reason.isRateLimit()) {
        logger.warn('Rate limit exceeded', {
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          path: req.path,
          role,
        });

        return res.status(429).json({
          error: 'Too Many Requests',
          message,
        });
      }

      // Handle any other denied request
      logger.warn('Request denied by Arcjet', {
        ip: req.ip,
        path: req.path,
        reason: decision.reason,
      });

      return res.status(403).json({
        error: 'Forbidden',
        message: 'Request denied by security policy',
      });
    }

    // Allow request
    return next();

  } catch (error) {
    logger.error('Arcjet middleware error:', error);

    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Something went wrong with security middleware',
    });
  }
};

export default securityMiddleware;
