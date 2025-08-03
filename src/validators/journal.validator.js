const { body, param } = require('express-validator');

exports.create = [
  body('userId').isString().notEmpty(),
  body('mood').isString().notEmpty(),
  body('text').isString().notEmpty(),
  body('timestamp').isISO8601(),
];

exports.getByUser = [
  param('userId').isString().notEmpty(),
];
