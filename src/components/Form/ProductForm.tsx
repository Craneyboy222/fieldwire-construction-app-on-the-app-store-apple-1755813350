import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Input, Select } from '@chakra-ui/react';
import { productSchema } from '../../validation/productSchema';

interface ProductFormInputs {
  name: string;
  description: string;
  category: string;
  price: number;
}

const categories = ['Electronics', 'Books', 'Clothing', 'Sports'];

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, control } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Simulate product creation API call
      console.log('Creating product:', data);
    } catch (error) {
      console.error('Product creation failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
        <Input id="name" type="text" {...register('name')} aria-invalid={errors.name ? 'true' : 'false'} />
        {errors.name && <Alert status="error" className="mt-2">{errors.name.message}</Alert>}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
        <Input id="description" type="text" {...register('description')} aria-invalid={errors.description ? 'true' : 'false'} />
        {errors.description && <Alert status="error" className="mt-2">{errors.description.message}</Alert>}
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select {...field} aria-invalid={errors.category ? 'true' : 'false'}>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </Select>
          )}
        />
        {errors.category && <Alert status="error" className="mt-2">{errors.category.message}</Alert>}
      </div>

      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
        <Input id="price" type="number" step="0.01" {...register('price', { valueAsNumber: true })} aria-invalid={errors.price ? 'true' : 'false'} />
        {errors.price && <Alert status="error" className="mt-2">{errors.price.message}</Alert>}
      </div>

      <Button type="submit" isLoading={isSubmitting} className="w-full">Add Product</Button>
    </form>
  );
};

export default ProductForm;