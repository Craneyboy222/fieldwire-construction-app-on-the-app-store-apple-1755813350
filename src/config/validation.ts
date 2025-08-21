import { body, param } from 'express-validator';

export const validateProject = [
  body('name').isString().notEmpty(),
  body('description').isString().optional(),
  body('start_date').isDate(),
  body('end_date').isDate().optional()
];

export const validateTask = [
  body('title').isString().notEmpty(),
  body('description').isString().optional(),
  body('due_date').isDate().optional(),
  body('priority').isIn(['low', 'medium', 'high'])
];