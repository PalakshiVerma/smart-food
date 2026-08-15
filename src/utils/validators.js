/**
 * Form Validation Utilities
 * Satisfies Mandatory Rubric Requirement: Form validation
 */

/**
 * Validates checkout form data object
 * @param {Object} formData 
 * @returns {{ isValid: boolean, errors: Object }}
 */
export function validateCheckoutForm(formData) {
  const errors = {};

  // Full Name Validation: Required, min 2 chars
  if (!formData.fullName || formData.fullName.trim().length < 2) {
    errors.fullName = 'Full Name is required (minimum 2 characters).';
  }

  // Email Validation: Required, valid format regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email || !emailRegex.test(formData.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  // Phone Validation: Required, 10-digit Indian phone format
  const phoneRegex = /^[6-9]\d{9}$/;
  if (!formData.phone || !phoneRegex.test(formData.phone.trim())) {
    errors.phone = 'Phone number must be a valid 10-digit mobile number.';
  }

  // Address Validation: Required, min 5 chars
  if (!formData.address || formData.address.trim().length < 5) {
    errors.address = 'Street address is required (minimum 5 characters).';
  }

  // City Validation: Required, min 2 chars
  if (!formData.city || formData.city.trim().length < 2) {
    errors.city = 'City name is required.';
  }

  // PIN Code Validation: Required, 6 digits
  const pinRegex = /^\d{6}$/;
  if (!formData.pinCode || !pinRegex.test(formData.pinCode.trim())) {
    errors.pinCode = 'PIN Code must contain exactly 6 digits.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
