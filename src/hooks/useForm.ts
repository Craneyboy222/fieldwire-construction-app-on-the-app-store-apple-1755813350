import { useState, ChangeEvent, FormEvent } from 'react';

export const useForm = <T>(initialValues: T) => {
  const [values, setValues] = useState(initialValues);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = (callback: () => void) => (event: FormEvent) => {
    event.preventDefault();
    callback();
  };

  return { values, handleChange, handleSubmit };
};