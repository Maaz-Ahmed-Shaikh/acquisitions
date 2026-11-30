import logger from '#config/logger.js';
import { cookies } from '#utils/cookies.js';
import { jwttoken } from '#utils/jwt.js';

/**
 * Resolve JWT from httpOnly cookie (browser / cookie jar) or
 * Authorization: Bearer <token> (Thunder Client / HTTPie).
 */
const getAccessToken = req => {
  const cookieToken = cookies.get(req, 'token');
  if (cookieToken) {
    return cookieToken;
  }

  const authHeader = req.get('authorization');
  if (!authHeader) {
    return null;
  }

  const [scheme, token] = authHeader.split(' ');
  if (scheme?.toLowerCase() !== 'bearer' || !token) {
    return null;
  }

  return token.trim();
};

export const authenticateToken = (req, res, next) => {
  try {
    const token = getAccessToken(req);

    if (!token) {
      return res.status(401).json({
        error: 'Authentication required',
        message:
          'No access token provided. Send Cookie: token=<jwt> or Authorization: Bearer <jwt>',
      });
    }

    const decoded = jwttoken.verify(token);
    req.user = decoded;

    logger.info(`User authenticated: ${decoded.email} (${decoded.role})`);

    return next();
  } catch (error) {
    logger.error('Authentication error', {
      message: error.message,
      stack: error.stack,
    });

    if (error.message === 'Failed to verify authentication token') {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'Invalid or expired token',
      });
    }

    return res.status(500).json({
      error: 'Internal server error',
      message: 'Error during authentication',
    });
  }
};

export const requireRole = allowedRoles => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          error: 'Authentication required',
          message: 'User not authenticated',
        });
      }

      if (!allowedRoles.includes(req.user.role)) {
        logger.warn(
          `Access denied for user ${req.user.email} with role ${req.user.role}. Required: ${allowedRoles.join(', ')}`
        );

        return res.status(403).json({
          error: 'Access denied',
          message: 'Insufficient permissions',
        });
      }

      return next();
    } catch (error) {
      logger.error('Role verification error', {
        message: error.message,
        stack: error.stack,
      });

      return res.status(500).json({
        error: 'Internal server error',
        message: 'Error during role verification',
      });
    }
  };
};
