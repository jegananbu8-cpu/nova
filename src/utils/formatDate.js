import { format } from 'date-fns';

/**
 * Format a date string or Timestamp to a readable format
 */
export const formatDate = (date, dateFormat = 'dd MMM yyyy') => {
  if (!date) return '—';
  try {
    const d = date.toDate ? date.toDate() : new Date(date);
    return format(d, dateFormat);
  } catch (error) {
    return '—';
  }
};

/**
 * Format date time
 */
export const formatDateTime = (date) => {
  return formatDate(date, 'dd MMM yyyy, h:mm a');
};

/**
 * Format currency (INR)
 */
export const formatCurrency = (amount, currency = 'INR') => {
  if (amount === undefined || amount === null) return '—';
  const num = Number(amount);
  if (isNaN(num)) return '—';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

/**
 * Capitalize first letter
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Convert snake_case or camelCase to Title Case
 */
export const toTitleCase = (str) => {
  if (!str) return '';
  return str
    .replace(/[_]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};