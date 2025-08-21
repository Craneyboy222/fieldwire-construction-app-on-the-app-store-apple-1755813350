/**
 * Validation error structure.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Validation result.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}