import { MIN_NAME_LENGTH, MIN_PASSWORD_LENGTH, MIN_USERNAME_LENGTH } from './validation';

export const ResponseMessage = {
  SIGNUP_SUCCESS: 'Successfully signed up!',
  LOGIN_SUCCESS: 'Successfully logged in!',
  UNAUTHORIZED: 'Unathorized!',
  EMAIL_IN_USE: 'Email already in use!',
  EMAIL_AVAILABLE: 'Email is available!',
  USERNAME_IN_USE: 'Username already in use!',
  USERNAME_AVAILABLE: 'Username is available!',
};

export const ValidationMessage = {
  USERNAME_ERROR: `Username is required! Must be at least ${MIN_USERNAME_LENGTH} characters long.`,
  FULLNAME_ERROR: `Fullname is required! Must be at least ${MIN_NAME_LENGTH} characters long.`,
  BIRTDATE_ERROR: 'Birthdate is required!',
  EMAIL_ERROR: 'Email is required!',
  PASSWORD_ERROR: `Password is required! Must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
};

export const ErrorMessage = {
  USER_ERROR: 'User no longer exists!',
};
