export const Messages = {
  // Auth
  AUTH_SIGNUP_SUCCESS: 'Successfully registered',
  AUTH_SIGNIN_SUCCESS: 'Successfully logged in',
  AUTH_SIGNOUT_SUCCESS: 'Successfully logged out',
  AUTH_EMAIL_VERIFIED: 'Account verified successfully',
  AUTH_OTP_SENT: 'OTP sent to your email address',
  AUTH_OTP_VERIFIED: 'OTP verified successfully',
  AUTH_PASSWORD_CHANGED: 'Password changed successfully',
  AUTH_PASSWORD_RESET_SENT: 'Reset password link sent to your email address',
  AUTH_PASSWORD_RESET: 'Password reset successfully',
  AUTH_EMAIL_NOT_REGISTERED: 'Email address not registered with us',
  AUTH_EMAIL_EXISTS: 'Email address already exists',
  AUTH_INVALID_PASSWORD: 'Invalid password',
  AUTH_ACCOUNT_UNVERIFIED: 'Your account is not verified',
  AUTH_ACCOUNT_INACTIVE: 'Your account is inactive',
  AUTH_ACCOUNT_BLOCKED: 'Your account is blocked',
  AUTH_INVALID_OTP: 'Invalid OTP',
  AUTH_OTP_EXPIRED: 'OTP has expired',
  AUTH_INVALID_TOKEN: 'Invalid or expired token',
  AUTH_INVALID_ORG_CODE: 'Invalid organisation code',
  AUTH_NO_SUBSCRIPTION: 'No active subscription. Please contact support@incursus.co',
  AUTH_USER_LIMIT_REACHED: 'Maximum user limit reached for your plan',

  // Profile
  PROFILE_FETCHED: 'Profile fetched successfully',
  PROFILE_UPDATED: 'Profile updated successfully',
  PROFILE_DELETED: 'Profile deleted successfully',
  PROFILE_NOT_FOUND: 'Profile not found',
  PROFILE_PICTURE_UPDATED: 'Profile picture updated successfully',

  // Case
  CASE_CREATED: 'Case created successfully',
  CASE_UPDATED: 'Case updated successfully',
  CASE_DELETED: 'Case deleted successfully',
  CASE_FETCHED: 'Cases fetched successfully',
  CASE_NOT_FOUND: 'Case not found',
  CASE_WITHDRAWN: 'Case withdrawn successfully',
  CASE_DRAFT: 'Case moved to draft successfully',

  // Employee
  EMPLOYEE_CREATED: 'Employee added successfully',
  EMPLOYEE_UPDATED: 'Employee updated successfully',
  EMPLOYEE_DELETED: 'Employee deleted successfully',
  EMPLOYEE_FETCHED: 'Employees fetched successfully',

  // Generic
  NOT_FOUND: 'Resource not found',
  FORBIDDEN: 'You do not have permission to access this resource',
  UNAUTHORIZED: 'Unauthorised access',
  VALIDATION_ERROR: 'Validation failed',
  INTERNAL_ERROR: 'Something went wrong. Please try again.',
  SUCCESS: 'Success',
} as const;
