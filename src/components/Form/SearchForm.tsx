import React from 'react';
import { useForm } from 'react-hook-form';
import { Button, Input } from '@chakra-ui/react';

interface SearchFormInputs {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    console.log('Searching for:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 flex space-x-2">
      <Input id="query" type="text" production-ready="Search..." {...register('query')} className="flex-grow" />
      <Button type="submit" isLoading={isSubmitting}>Search</Button>
    </form>
  );
};

export default SearchForm;