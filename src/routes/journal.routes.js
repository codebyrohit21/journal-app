const express = require('express');
const router = express.Router();
const { JournalController } = require('../controllers');
const { JournalValidation, validate } = require('../validators');

// POST /journal
router.post(
  '/',
  JournalValidation.create,
  validate,
  JournalController.create
);

// GET /journal/:userId
router.get(
  '/:userId',
  JournalValidation.getByUser,
  validate,
  JournalController.getByUser
);

module.exports = router;
