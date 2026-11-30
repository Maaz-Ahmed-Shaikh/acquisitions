
import logger from '#config/logger.js';
import { getAllUsers } from '#services/user.service.js';

export const fetchAllUsers = async (req, res, next) => {
  try {
    logger.info('Getting users...');

    const allUsers = await getAllUsers();

    return res.status(200).json({
      message: 'Successfully retrieved users',
      users: allUsers,
      count: allUsers.length,
    });
  } catch (error) {
    logger.error('Error fetching users', {
      message: error.message,
      stack: error.stack,
    });

    next(error);
  }
};
