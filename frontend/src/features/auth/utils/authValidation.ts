export type LoginFormValues = {
  email: string;
  password: string;
};

export type RegisterFormValues = {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phoneNumber: string;
};

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const getEmailError = (value: string) => {
  if (!value.trim()) {
    return 'Email address is required.';
  }

  if (!emailPattern.test(value.trim())) {
    return 'Enter a valid email address.';
  }

  return undefined;
};

const getPasswordError = (value: string, strict = false) => {
  if (!value.trim()) {
    return 'Password is required.';
  }

  if (value.length < 8) {
    return 'Password must be at least 8 characters long.';
  }

  if (strict && !/[A-Z]/.test(value)) {
    return 'Password must include at least one uppercase letter.';
  }

  if (strict && !/[a-z]/.test(value)) {
    return 'Password must include at least one lowercase letter.';
  }

  if (strict && !/[0-9]/.test(value)) {
    return 'Password must include at least one number.';
  }

  return undefined;
};

const getNameError = (value: string, label: string) => {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return `${label} is required.`;
  }

  if (trimmedValue.length < 2) {
    return `${label} must be at least 2 characters long.`;
  }

  return undefined;
};

const getPhoneError = (value: string) => {
  const digits = value.replace(/\D/g, '');

  if (!digits) {
    return 'Phone number is required.';
  }

  if (![10, 11].includes(digits.length)) {
    return 'Enter a valid Nigerian phone number.';
  }

  return undefined;
};

export const normalizePhoneNumber = (value: string) => {
  const digits = value.replace(/\D/g, '');

  if (digits.startsWith('234')) {
    return `+${digits}`;
  }

  if (digits.length === 11 && digits.startsWith('0')) {
    return `+234${digits.slice(1)}`;
  }

  return `+234${digits}`;
};

export const validateLoginField = (
  field: keyof LoginFormValues,
  values: LoginFormValues,
) => {
  switch (field) {
    case 'email':
      return getEmailError(values.email);
    case 'password':
      return getPasswordError(values.password);
    default:
      return undefined;
  }
};

export const validateRegisterField = (
  field: keyof RegisterFormValues,
  values: RegisterFormValues,
) => {
  switch (field) {
    case 'firstName':
      return getNameError(values.firstName, 'First name');
    case 'lastName':
      return getNameError(values.lastName, 'Last name');
    case 'email':
      return getEmailError(values.email);
    case 'phoneNumber':
      return getPhoneError(values.phoneNumber);
    case 'password':
      return getPasswordError(values.password, true);
    default:
      return undefined;
  }
};

export const validateLoginForm = (values: LoginFormValues): FieldErrors<LoginFormValues> => {
  return {
    email: validateLoginField('email', values),
    password: validateLoginField('password', values),
  };
};

export const validateRegisterForm = (
  values: RegisterFormValues,
): FieldErrors<RegisterFormValues> => {
  return {
    email: validateRegisterField('email', values),
    firstName: validateRegisterField('firstName', values),
    lastName: validateRegisterField('lastName', values),
    password: validateRegisterField('password', values),
    phoneNumber: validateRegisterField('phoneNumber', values),
  };
};
