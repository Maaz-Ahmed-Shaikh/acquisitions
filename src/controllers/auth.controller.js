import logger from '#config/logger.js';
import { signupSchema, signInSchema } from '#validations/auth.validation.js';
import { formatValidationError } from '#utils/format-validation-error.js';
import { createUser, authenticateUser } from '#services/auth.service.js';
import { jwttoken } from '#utils/jwt.js';
import { cookies } from '#utils/cookies.js';

const issueAuthToken = (res, user) => {
  const token = jwttoken.sign({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  cookies.set(res, 'token', token);

  return token;
};

export const signup = async (req, res, next) => {
  try {
    // Validate request body
    const validationResult = signupSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    // Extract validated details
    const { name, email, password, role } = validationResult.data;

    // Create user in database and hash password
    const user = await createUser({
      name,
      email,
      password,
      role,
    });

    // Cookie for browsers + token in body for Thunder Client / HTTPie Bearer
    const token = issueAuthToken(res, user);

    logger.info(`User registered successfully: ${email}`);

    return res.status(201).json({
      message: 'User registered successfully',
      user,
      token,
    });
  } catch (error) {
    logger.error('Signup error', {
      message: error.message,
      stack: error.stack,
    });

    if (error.message === 'User with this email already exists') {
      return res.status(409).json({
        error: 'Email already exists',
      });
    }

    return next(error);
  }
};

export const signIn = async (req, res, next) => {
  try {
    const validationResult = signInSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    const { email, password } = validationResult.data;
    const user = await authenticateUser({ email, password });
    const token = issueAuthToken(res, user);

    logger.info(`User signed in successfully: ${email}`);

    return res.status(200).json({
      message: 'User signed in successfully',
      user,
      token,
    });
  } catch (error) {
    logger.error('Sign in error', {
      message: error.message,
      stack: error.stack,
    });

    if (
      error.message === 'User not found' ||
      error.message === 'Invalid password'
    ) {
      return res.status(401).json({
        error: 'Invalid credentials',
      });
    }

    return next(error);
  }
};

export const signOut = async (req, res, next) => {
  try {
    cookies.clear(res, 'token');

    logger.info('User signed out successfully');

    return res.status(200).json({
      message: 'User signed out successfully',
    });
  } catch (error) {
    logger.error('Sign out error', {
      message: error.message,
      stack: error.stack,
    });

    return next(error);
  }
};
