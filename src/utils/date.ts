import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date | string, formatStr: string = 'yyyy-MM-dd'): string => {
  try {
    const parsedDate = typeof date === 'string' ? parseISO(date) : date;
    return format(parsedDate, formatStr);
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

export const getCurrentDate = (): string => {
  return format(new Date(), 'yyyy-MM-dd');
};
