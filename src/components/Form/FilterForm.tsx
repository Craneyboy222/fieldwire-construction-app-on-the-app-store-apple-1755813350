import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Select, Button } from '@chakra-ui/react';

interface FilterFormInputs {
  status: string;
  priority: string;
}

const statuses = ['Open', 'In Progress', 'Closed'];
const priorities = ['Low', 'Medium', 'High'];

const FilterForm: React.FC = () => {
  const { handleSubmit, control, formState: { isSubmitting } } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    console.log('Filtering with:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-4">
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <Select {...field} aria-label="Status">
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </Select>
          )}
        />
      </div>

      <div>
        <label htmlFor="priority" className="block text-sm font-medium text-gray-700">Priority</label>
        <Controller
          name="priority"
          control={control}
          render={({ field }) => (
            <Select {...field} aria-label="Priority">
              {priorities.map((priority) => (
                <option key={priority} value={priority}>{priority}</option>
              ))}
            </Select>
          )}
        />
      </div>

      <Button type="submit" isLoading={isSubmitting} className="w-full">Apply Filters</Button>
    </form>
  );
};

export default FilterForm;