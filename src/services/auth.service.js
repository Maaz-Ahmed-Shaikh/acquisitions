import bcrypt from 'bcrypt';
import { eq } from 'drizzle-orm';

import logger from '#config/logger.js';
import { db } from '#config/database.js';
import { users } from '#models/user.model.js';

// Hash password
export const hashPassword = async password => {
  try {
    return await bcrypt.hash(password, 10);
  } catch (error) {
    logger.error('Error hashing the password', {
      message: error.message,
      stack: error.stack,
    });

    throw new Error('Error hashing password', { cause: error });
  }
};

export const comparePassword = async (password, hashedPassword) => {
  try {
    return await bcrypt.compare(password, hashedPassword);
  } catch (error) {
    logger.error('Error comparing password', {
      message: error.message,
      stack: error.stack,
    });

    throw new Error('Error comparing password', { cause: error });
  }
};

// Create user
export const createUser = async ({ name, email, password, role = 'user' }) => {
  try {
    // Check if the email already exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      throw new Error('User with this email already exists');
    }

    // Hash the password
    const hashedPassword = await hashPassword(password);

    // Insert the user into the database
    const [newUser] = await db
      .insert(users)
      .values({
        name,
        email,
        password: hashedPassword,
        role,
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
      });

    logger.info(`User created successfully: ${email}`);

    return newUser;
  } catch (error) {
    logger.error('Error creating the user', {
      message: error.message,
      stack: error.stack,
    });

    throw error;
  }
};

export const authenticateUser = async ({ email, password }) => {
  try {
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (!existingUser) {
      throw new Error('User not found');
    }

    const isPasswordValid = await comparePassword(
      password,
      existingUser.password
    );

    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }

    logger.info(`User authenticated successfully: ${existingUser.email}`);

    return {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
      role: existingUser.role,
    };
  } catch (error) {
    logger.error('Error authenticating user', {
      message: error.message,
      stack: error.stack,
    });

    throw error;
  }
};
