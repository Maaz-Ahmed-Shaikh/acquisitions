
import express from 'express';

import {
  fetchAllUsers,
} from '#controllers/users.controller.js';

const router = express.Router();

// GET all users from database
router.get('/', fetchAllUsers);

// GET user by ID
router.get('/:id', (req, res) => {
  res.send('GET /users/:id');
});

// UPDATE user by ID
router.put('/:id', (req, res) => {
  res.send('PUT /users/:id');
});

// DELETE user by ID
router.delete('/:id', (req, res) => {
  res.send('DELETE /users/:id');
});

export default router;
