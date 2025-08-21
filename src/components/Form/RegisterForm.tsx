import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Input } from '@chakra-ui/react';
import { registerSchema } from '../../validation/registerSchema';

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
}

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormInputs>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      // Simulate registration API call
      console.log('Registering:', data);
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
        <Input id="name" type="text" {...register('name')} aria-invalid={errors.name ? 'true' : 'false'} />
        {errors.name && <Alert status="error" className="mt-2">{errors.name.message}</Alert>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <Input id="email" type="email" {...register('email')} aria-invalid={errors.email ? 'true' : 'false'} />
        {errors.email && <Alert status="error" className="mt-2">{errors.email.message}</Alert>}
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <Input id="password" type="password" {...register('password')} aria-invalid={errors.password ? 'true' : 'false'} />
        {errors.password && <Alert status="error" className="mt-2">{errors.password.message}</Alert>}
      </div>

      <Button type="submit" isLoading={isSubmitting} className="w-full">Register</Button>
    </form>
  );
};

export default RegisterForm;