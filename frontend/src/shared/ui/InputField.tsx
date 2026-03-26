import type { InputHTMLAttributes, ReactNode } from 'react';

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: ReactNode;
  hint?: ReactNode;
  label: string;
  leftAdornment?: ReactNode;
  rightAdornment?: ReactNode;
  wrapperClassName?: string;
};

export const InputField = ({
  className = '',
  error,
  hint,
  id,
  label,
  leftAdornment,
  name,
  rightAdornment,
  wrapperClassName = '',
  ...props
}: InputFieldProps) => {
  const inputId = id ?? name;
  const errorId = inputId ? `${inputId}-error` : undefined;
  const hintId = inputId ? `${inputId}-hint` : undefined;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={wrapperClassName}>
      <label className="block text-[16px] font-medium text-ink-600" htmlFor={inputId}>
        {label}
      </label>

      <div
        className={`mt-3 flex items-center overflow-hidden rounded-[10px] border bg-white transition ${
          error
            ? 'border-red-300 focus-within:border-red-400 focus-within:ring-4 focus-within:ring-red-100'
            : 'border-surface-300 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10'
        }`}
      >
        {leftAdornment ? (
          <div
            className={`flex h-[54px] shrink-0 items-center px-4 ${
              error ? 'border-r border-red-200' : 'border-r border-surface-300'
            }`}
          >
            {leftAdornment}
          </div>
        ) : null}

        <input
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className={`h-[54px] w-full bg-white px-4 text-[15px] text-ink-700 outline-none placeholder:text-ink-100 ${rightAdornment ? 'pr-3' : 'pr-4'} ${className}`}
          id={inputId}
          name={name}
          {...props}
        />

        {rightAdornment ? (
          <div className="flex h-[54px] shrink-0 items-center pr-4">
            {rightAdornment}
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="mt-2 text-xs font-medium leading-5 text-red-500" id={errorId}>
          {error}
        </p>
      ) : null}

      {hint ? (
        <p className="mt-2 text-xs leading-5 text-ink-300" id={hintId}>
          {hint}
        </p>
      ) : null}
    </div>
  );
};
