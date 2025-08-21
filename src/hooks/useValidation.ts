import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const useValidation = <T>(initialValues: T, validate: (values: T) => Record<string, string>) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateValues = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    return { isValid: Object.keys(validationErrors).length === 0, errors: validationErrors };
  };

  return { values, setValues, errors, validateValues };
};