import React from 'react';
import { useForm } from 'react-hook-form';
import { useHistory } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Alert, Button, Input } from '@chakra-ui/react';
import { loginSchema } from '../../validation/loginSchema';

interface LoginFormInputs {
  email: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });
  const history = useHistory();

  const onSubmit = async (data: LoginFormInputs) => {
    try {
      // Simulate login API call
      console.log('Logging in:', data);
      history.push('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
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

      <Button type="submit" isLoading={isSubmitting} className="w-full">Login</Button>
    </form>
  );
};

export default LoginForm;