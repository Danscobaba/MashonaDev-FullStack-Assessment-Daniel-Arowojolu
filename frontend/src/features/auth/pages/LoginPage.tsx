import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { loginUser } from '@/features/auth/api/authApi';
import { useAuth } from '@/features/auth/context/useAuth';
import AuthShell from '@/features/auth/components/AuthShell';
import {
  type FieldErrors,
  type LoginFormValues,
  validateLoginField,
  validateLoginForm,
} from '@/features/auth/utils/authValidation';
import { routePaths } from '@/shared/config/routes';
import { getApiErrorMessage } from '@/shared/lib/api/getApiErrorMessage';
import { Button } from '@/shared/ui/Button';
import { InputField } from '@/shared/ui/InputField';

const initialValues: LoginFormValues = {
  email: '',
  password: '',
};

const LoginPage = () => {
  const [errors, setErrors] = useState<FieldErrors<LoginFormValues>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [values, setValues] = useState<LoginFormValues>(initialValues);
  const navigate = useNavigate();
  const { setSession } = useAuth();

  const handleChange =
    (field: keyof LoginFormValues) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const nextValues = {
        ...values,
        [field]: event.target.value,
      };

      setValues(nextValues);

      if (errors[field]) {
        setErrors((currentErrors) => ({
          ...currentErrors,
          [field]: validateLoginField(field, nextValues),
        }));
      }
    };

  const handleBlur = (field: keyof LoginFormValues) => {
    setErrors((currentErrors) => ({
      ...currentErrors,
      [field]: validateLoginField(field, values),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateLoginForm(values);
    const hasErrors = Object.values(nextErrors).some(Boolean);

    setErrors(nextErrors);

    if (hasErrors) {
      return;
    }

    try {
      setIsSubmitting(true);

      const session = await loginUser(values);

      setSession(session);
      toast.success('Welcome back.');
      navigate(routePaths.dashboard.home, { replace: true });
    } catch (error) {
      const message = getApiErrorMessage(error, 'Unable to log you in right now.');

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthShell
      description={
        <>
          Log in to Mashona Logistics to enjoy seamless shipping to over 300
          countries right from Nigeria. Don&apos;t have an account yet?{' '}
          <button
            className="font-bold text-brand-600 transition hover:text-brand-700 hover:underline"
            onClick={() => navigate(routePaths.auth.register)}
            type="button"
          >
            Sign Up
          </button>
        </>
      }
      panelDescription="Monitor your shipments from Nigeria! Enjoy swift delivery and seamless customs processing"
      panelTitle="Effortlessly Track Your Shipments from Nigeria!"
      title="Sign in to your account"
    >
      <form className="space-y-6" noValidate onSubmit={handleSubmit}>
        <InputField
          autoComplete="email"
          error={errors.email}
          id="login-email"
          label="Email"
          name="email"
          onBlur={() => handleBlur('email')}
          onChange={handleChange('email')}
          placeholder="user@example.com"
          type="email"
          value={values.email}
        />

        <InputField
          autoComplete="current-password"
          error={errors.password}
          id="login-password"
          label="Password"
          name="password"
          onBlur={() => handleBlur('password')}
          onChange={handleChange('password')}
          placeholder="Enter Password"
          rightAdornment={
            <button
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="text-[#b5b9c5] transition hover:text-[#8f94a3]"
              onClick={() => setShowPassword((current) => !current)}
              type="button"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          }
          type={showPassword ? 'text' : 'password'}
          value={values.password}
        />

        <button
          className="block text-sm font-semibold text-brand-500 transition hover:text-brand-600 hover:underline"
          type="button"
        >
          Forgot Password?
        </button>

        <Button
          disabled={isSubmitting}
          className="h-[44px] min-w-[122px] rounded-[8px] px-6 text-[14px] bg-[linear-gradient(180deg,var(--color-brand-500)_0%,var(--color-brand-600)_100%)] text-white shadow-brand hover:brightness-[1.03]"
          type="submit"
        >
          {isSubmitting ? 'Logging in...' : 'Login'}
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

export default LoginPage;
