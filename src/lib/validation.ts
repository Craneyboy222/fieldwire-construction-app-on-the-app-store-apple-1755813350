export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function validateData(tableName: string, data: object) {
  // Add validation logic based on table schemas
  // Example:
  if (tableName === 'Users') {
    if (!data['email'] || !data['password_hash']) {
      throw new ValidationError('Missing required fields for Users');
    }
  }
  // Add more validation cases as needed
}