/**
 * Create a structured HTTP error
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Human-readable message
 * @param {any} errors - Optional validation error details
 */
export const createError = (statusCode, message, errors = null) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  if (errors) error.errors = errors;
  return error;
};