import bcrypt from 'bcryptjs';
import validator from 'validator';

/**
 * Handle errors in a consistent format
 */
export const handleError = (message, status = 500, code = 'ERROR') => {
  const error = new Error(message);
  error.status = status;
  error.code = code;
  error.customError = {
    status,
    code
  };
  return error;
};

/**
 * Hash password using bcryptjs
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
export const hashPassword = async (password) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    return hashedPassword;
  } catch (error) {
    throw handleError('Error hashing password', 500, 'HASH_ERROR');
  }
};

/**
 * Compare password with hashed password
 * @param {string} password - Plain text password
 * @param {string} hashedPassword - Hashed password
 * @returns {Promise<boolean>} True if passwords match
 */
export const comparePassword = async (password, hashedPassword) => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    return isMatch;
  } catch (error) {
    throw handleError('Error comparing passwords', 500, 'COMPARE_ERROR');
  }
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const isValidEmail = (email) => {
  return validator.isEmail(email);
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} True if valid URL
 */
export const isValidURL = (url) => {
  return validator.isURL(url);
};

/**
 * Sanitize string input
 * @param {string} input - String to sanitize
 * @returns {string} Sanitized string
 */
export const sanitizeString = (input) => {
  if (typeof input !== 'string') return '';
  return validator.trim(validator.escape(input));
};

/**
 * Validate pagination parameters
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @returns {Object} Validated {page, limit}
 */
export const validatePagination = (page = 1, limit = 10) => {
  const validPage = Math.max(1, parseInt(page) || 1);
  const validLimit = Math.min(100, Math.max(1, parseInt(limit) || 10));
  
  return {
    page: validPage,
    limit: validLimit,
    skip: (validPage - 1) * validLimit
  };
};

/**
 * Format response object
 * @param {string} status - 'success' or 'error'
 * @param {string} message - Response message
 * @param {*} data - Response data
 * @returns {Object} Formatted response
 */
export const formatResponse = (status, message, data = null) => {
  return {
    status,
    message,
    ...(data !== null && { data })
  };
};

/**
 * Get current timestamp in ISO format
 * @returns {string} Current timestamp
 */
export const getCurrentTimestamp = () => {
  return new Date().toISOString();
};

/**
 * Generate random string
 * @param {number} length - Length of random string
 * @returns {string} Random string
 */
export const generateRandomString = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Delay execution (for testing)
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Resolves after delay
 */
export const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Check if object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} True if empty
 */
export const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0;
};

/**
 * Deep copy object
 * @param {Object} obj - Object to copy
 * @returns {Object} Deep copy
 */
export const deepCopy = (obj) => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Validate ObjectId format
 * @param {string} id - ID to validate
 * @returns {boolean} True if valid MongoDB ObjectId
 */
export const isValidObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id);
};

/**
 * Extract key fields from object
 * @param {Object} obj - Object to extract from
 * @param {string[]} keys - Keys to extract
 * @returns {Object} Object with only specified keys
 */
export const pickFields = (obj, keys) => {
  const result = {};
  keys.forEach(key => {
    if (key in obj) {
      result[key] = obj[key];
    }
  });
  return result;
};

/**
 * Omit key fields from object
 * @param {Object} obj - Object to omit from
 * @param {string[]} keys - Keys to omit
 * @returns {Object} Object without specified keys
 */
export const omitFields = (obj, keys) => {
  const result = { ...obj };
  keys.forEach(key => {
    delete result[key];
  });
  return result;
};

/**
 * Calculate date difference in days
 * @param {Date} date1 - First date
 * @param {Date} date2 - Second date
 * @returns {number} Difference in days
 */
export const dateDifference = (date1, date2) => {
  const time = Math.abs(date2 - date1);
  return Math.ceil(time / (1000 * 3600 * 24));
};

export default {
  handleError,
  hashPassword,
  comparePassword,
  isValidEmail,
  isValidURL,
  sanitizeString,
  validatePagination,
  formatResponse,
  getCurrentTimestamp,
  generateRandomString,
  delay,
  isEmptyObject,
  deepCopy,
  isValidObjectId,
  pickFields,
  omitFields,
  dateDifference
};
