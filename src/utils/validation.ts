import { body, param, validationResult } from 'express-validator';

export const validateProject = [
  body('name').isString().notEmpty(),
  body('description').optional().isString(),
  body('start_date').isISO8601().toDate(),
  body('end_date').optional().isISO8601().toDate()
];

export const validateTask = [
  body('title').isString().notEmpty(),
  body('project_id').isUUID(),
  body('assigned_to').optional().isUUID(),
  body('due_date').optional().isISO8601().toDate()
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};