import { type ChangeEvent, type FormEvent, useState } from 'react';
import { ChevronDown, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { registerUser } from '@/features/auth/api/authApi';
import { useAuth } from '@/features/auth/context/useAuth';
import AuthShell from '@/features/auth/components/AuthShell';
import {
  type FieldErrors,
  normalizePhoneNumber,
  type RegisterFormValues,
  validateRegisterField,
  validateRegisterForm,
} from '@/features/auth/utils/authValidation';
import { routePaths } from '@/shared/config/routes';
import { getApiErrorMessage } from '@/shared/lib/api/getApiErrorMessage';
import { Button } from '@/shared/ui/Button';
import { InputField } from '@/shared/ui/InputField';

const initialValues: RegisterFormValues = {
  email: '',
  firstName: '',
  lastName: '',
  password: '',
  phoneNumber: '',
};

const RegisterPage = () => {
  const [errors, setErrors] = useState<FieldErrors<RegisterFormValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState<RegisterFormValues>(initialValues);
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const handleChange =
    (field: keyof RegisterFormValues) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const nextValues = {
        ...values,
        [field]: event.target.value,
      };

      setValues(nextValues);

      if (errors[field]) {
        setErrors((currentErrors) => ({
          ...currentErrors,
          [field]: validateRegisterField(field, nextValues),
        }));
      }
    };

  const handleBlur = (field: keyof RegisterFormValues) => {
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: validateRegisterField(field, values),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateRegisterForm(values);
    const hasErrors = Object.values(nextErrors).some(Boolean);

    setErrors(nextErrors);

    if (hasErrors) {
      return;
    }

    try {
      setIsSubmitting(true);

      const session = await registerUser({
        ...values,
        phoneNumber: normalizePhoneNumber(values.phoneNumber),
      });

      setSession(session);
      toast.success('Account created successfully.');
      navigate(routePaths.dashboard.home, { replace: true });
    } catch (error) {
      const message = getApiErrorMessage(error, 'Unable to create your account right now.');

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      description={
        <>
          Sign up for Mashona Logistics and gain unlimited access to shipping to
          over 300 countries from Nigeria. Do you already have an account?{' '}
          <button
            className="font-bold text-brand-600 transition hover:text-brand-700 hover:underline"
            onClick={() => navigate(routePaths.auth.login)}
            type="button"
          >
            Login
          </button>
        </>
      }
      panelDescription="Access global markets with our quick shipping from Nigeria! Fast delivery and easy customs to 300+ countries."
      panelTitle="Seamlessly Delivering to Over 300 Countries from Nigeria!"
      title="Create an account"
    >
      <form className="space-y-6" noValidate onSubmit={handleSubmit}>
        <div className="grid gap-6 sm:grid-cols-2">
          <InputField
            autoComplete="name"
            error={errors.firstName}
            id="register-first-name"
            label="First name"
            name="firstName"
            onBlur={() => handleBlur('firstName')}
            onChange={handleChange('firstName')}
            placeholder="John"
            type="text"
            value={values.firstName}
          />

          <InputField
            autoComplete="family-name"
            error={errors.lastName}
            id="register-last-name"
            label="Last name"
            name="lastName"
            onBlur={() => handleBlur('lastName')}
            onChange={handleChange('lastName')}
            placeholder="Doe"
            type="text"
            value={values.lastName}
          />
        </div>

        <InputField
          autoComplete="email"
          error={errors.email}
          id="register-email"
          label="Email"
          name="email"
          onBlur={() => handleBlur('email')}
          onChange={handleChange('email')}
          placeholder="user@example.com"
          type="email"
          value={values.email}
        />

        <InputField
          autoComplete="tel-national"
          error={errors.phoneNumber}
          id="register-phone"
          label="Phone Number"
          leftAdornment={
            <span className="inline-flex items-center gap-2 text-[#8f94a3]">
              <span>+234</span>
              <ChevronDown className="h-4 w-4 text-[#c2c6d2]" />
            </span>
          }
          name="phoneNumber"
          onBlur={() => handleBlur('phoneNumber')}
          onChange={handleChange('phoneNumber')}
          placeholder="8012345678"
          type="tel"
          value={values.phoneNumber}
        />

        <InputField
          autoComplete="new-password"
          error={errors.password}
          id="register-password"
          label="Password"
          name="password"
          onBlur={() => handleBlur('password')}
          onChange={handleChange('password')}
          placeholder="Enter Password"
          rightAdornment={
            <button
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-ink-50 transition hover:text-ink-200"
              onClick={() => setShowPassword((current) => !current)}
              type="button"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          }
          type={showPassword ? 'text' : 'password'}
          value={values.password}
        />

        <Button
          disabled={isSubmitting}
          className="h-[44px] min-w-[140px] rounded-[8px] px-6 text-[14px] bg-[linear-gradient(180deg,var(--color-brand-500)_0%,var(--color-brand-600)_100%)] text-white shadow-brand hover:brightness-[1.03]"
          type="submit"
        >
          {isSubmitting ? 'Creating...' : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 max-w-100 text-sm leading-6 text-ink-300">
        By clicking on create account you agree to our{' '}
        <button className="font-bold text-brand-600 transition hover:text-brand-700 hover:underline" type="button">
          privacy policy
        </button>{' '}
        and{' '}
        <button className="font-bold text-brand-600 transition hover:text-brand-700 hover:underline" type="button">
          terms of use
        </button>
      </p>
    </AuthShell>
  );
};

export default RegisterPage;
