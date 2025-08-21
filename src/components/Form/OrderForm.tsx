import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Button, Input, Select } from '@chakra-ui/react';
import { orderSchema } from '../../validation/orderSchema';

interface OrderFormInputs {
  customerName: string;
  product: string;
  quantity: number;
  address: string;
}

const products = ['Laptop', 'Smartphone', 'Tablet', 'Headphones'];

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, control } = useForm<OrderFormInputs>({
    resolver: zodResolver(orderSchema),
  });

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Simulate order creation API call
      console.log('Creating order:', data);
    } catch (error) {
      console.error('Order creation failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
      <div>
        <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Customer Name</label>
        <Input id="customerName" type="text" {...register('customerName')} aria-invalid={errors.customerName ? 'true' : 'false'} />
        {errors.customerName && <Alert status="error" className="mt-2">{errors.customerName.message}</Alert>}
      </div>

      <div>
        <label htmlFor="product" className="block text-sm font-medium text-gray-700">Product</label>
        <Controller
          name="product"
          control={control}
          render={({ field }) => (
            <Select {...field} aria-invalid={errors.product ? 'true' : 'false'}>
              {products.map((product) => (
                <option key={product} value={product}>{product}</option>
              ))}
            </Select>
          )}
        />
        {errors.product && <Alert status="error" className="mt-2">{errors.product.message}</Alert>}
      </div>

      <div>
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
        <Input id="quantity" type="number" {...register('quantity', { valueAsNumber: true })} aria-invalid={errors.quantity ? 'true' : 'false'} />
        {errors.quantity && <Alert status="error" className="mt-2">{errors.quantity.message}</Alert>}
      </div>

      <div>
        <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
        <Input id="address" type="text" {...register('address')} aria-invalid={errors.address ? 'true' : 'false'} />
        {errors.address && <Alert status="error" className="mt-2">{errors.address.message}</Alert>}
      </div>

      <Button type="submit" isLoading={isSubmitting} className="w-full">Place Order</Button>
    </form>
  );
};

export default OrderForm;