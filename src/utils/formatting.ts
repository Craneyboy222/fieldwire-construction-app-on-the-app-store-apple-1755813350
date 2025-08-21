export const formatString = (str: string): string => {
  return str.trim().toLowerCase();
};

export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat().format(num);
};
