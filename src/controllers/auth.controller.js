
import logger from '#config/logger.js';
import { signupSchema } from '#validations/auth.validation.js';
import { formatValidationError } from '#utils/format-validation-error.js';
import { createUser } from '#services/auth.service.js';
import { jwttoken } from '#utils/jwt.js';
import { cookies } from '#utils/cookies.js';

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

    // Generate JWT
    const token = jwttoken.sign({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    // Set authentication cookie
    cookies.set(res, 'token', token);

    logger.info(`User registered successfully: ${email}`);

    // Send response
    return res.status(201).json({
      message: 'User registered successfully',
      user,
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
