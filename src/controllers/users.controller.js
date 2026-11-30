import logger from '#config/logger.js';
import { formatValidationError } from '#utils/format-validation-error.js';
import {
  getAllUsers as getAllUsersService,
  getUserById as getUserByIdService,
  updateUser as updateUserService,
  deleteUser as deleteUserService,
} from '#services/users.service.js';
import {
  updateUserSchema,
  userIdSchema,
} from '#validations/users.validation.js';

export const getAllUsers = async (req, res, next) => {
  try {
    logger.info('Getting users...');

    const users = await getAllUsersService();

    return res.status(200).json({
      message: 'Successfully retrieved users',
      users,
      count: users.length,
    });
  } catch (error) {
    logger.error('Error fetching users', {
      message: error.message,
      stack: error.stack,
    });

    return next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    logger.info(`Getting user by id: ${req.params.id}`);

    const validationResult = userIdSchema.safeParse({ id: req.params.id });

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    const { id } = validationResult.data;
    const user = await getUserByIdService(id);

    logger.info(`User retrieved successfully: ${user.email}`);

    return res.status(200).json({
      message: 'User retrieved successfully',
      user,
    });
  } catch (error) {
    logger.error('Error fetching user by id', {
      message: error.message,
      stack: error.stack,
    });

    if (error.message === 'User not found') {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    return next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    logger.info(`Updating user: ${req.params.id}`);

    const idValidationResult = userIdSchema.safeParse({ id: req.params.id });

    if (!idValidationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(idValidationResult.error),
      });
    }

    const updateValidationResult = updateUserSchema.safeParse(req.body);

    if (!updateValidationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(updateValidationResult.error),
      });
    }

    const { id } = idValidationResult.data;
    const updates = updateValidationResult.data;

    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication required',
        message: 'You must be logged in to update user information',
      });
    }

    // Authenticated users can only change their own info; admins can update any user
    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({
        error: 'Access denied',
        message: 'You can only update your own information',
      });
    }

    // Only admin can change role
    if (updates.role && req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Access denied',
        message: 'Only administrators can change user roles',
      });
    }

    if (req.user.role !== 'admin') {
      delete updates.role;
    }

    const user = await updateUserService(id, updates);

    logger.info(`User updated successfully: ${user.email}`);

    return res.status(200).json({
      message: 'User updated successfully',
      user,
    });
  } catch (error) {
    logger.error('Error updating user', {
      message: error.message,
      stack: error.stack,
    });

    if (error.message === 'User not found') {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    if (error.message === 'Email already exists') {
      return res.status(409).json({
        error: 'Email already exists',
      });
    }

    return next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    logger.info(`Deleting user: ${req.params.id}`);

    const validationResult = userIdSchema.safeParse({ id: req.params.id });

    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: formatValidationError(validationResult.error),
      });
    }

    const { id } = validationResult.data;

    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication required',
        message: 'You must be logged in to delete users',
      });
    }

    if (req.user.role !== 'admin') {
      return res.status(403).json({
        error: 'Access denied',
        message: 'Only administrators can delete users',
      });
    }

    if (req.user.id === id) {
      return res.status(403).json({
        error: 'Operation denied',
        message: 'You cannot delete your own account',
      });
    }

    const user = await deleteUserService(id);

    logger.info(`User deleted successfully: ${user.email}`);

    return res.status(200).json({
      message: 'User deleted successfully',
      user,
    });
  } catch (error) {
    logger.error('Error deleting user', {
      message: error.message,
      stack: error.stack,
    });

    if (error.message === 'User not found') {
      return res.status(404).json({
        error: 'User not found',
      });
    }

    return next(error);
  }
};
