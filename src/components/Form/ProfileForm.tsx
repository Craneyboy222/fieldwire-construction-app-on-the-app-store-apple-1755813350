import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Input } from '@chakra-ui/react';
import { profileSchema } from '../../validation/profileSchema';

interface ProfileFormInputs {
  name: string;
  email: string;
  phone: string;
}

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProfileFormInputs>({
    resolver: zodResolver(profileSchema),
  });

  const onSubmit = async (data: ProfileFormInputs) => {
    try {
      // Simulate profile update API call
      console.log('Updating profile:', data);
    } catch (error) {
      console.error('Profile update failed:', error);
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
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
        <Input id="phone" type="text" {...register('phone')} aria-invalid={errors.phone ? 'true' : 'false'} />
        {errors.phone && <Alert status="error" className="mt-2">{errors.phone.message}</Alert>}
      </div>

      <Button type="submit" isLoading={isSubmitting} className="w-full">Update Profile</Button>
    </form>
  );
};

export default ProfileForm;