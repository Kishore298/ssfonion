import { forwardRef } from 'react';

export const FormInput = forwardRef(function FormInput(
  {
    id,
    label,
    error,
    icon: Icon,
    type = 'text',
    required = false,
    className = '',
    ...rest
  },
  ref
) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="font-label text-label-md text-on-surface">
        {label}
        {required && (
          <span className="text-primary ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            className="w-5 h-5 absolute left-3.5 text-primary pointer-events-none"
            aria-hidden="true"
          />
        )}
        <input
          ref={ref}
          id={id}
          type={type}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={errorId}
          className={`w-full rounded-sm bg-surface text-on-surface border-2 px-3.5 sm:px-4 py-2.5 sm:py-3 font-body text-sm sm:text-body-md placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
            Icon ? 'pl-10 sm:pl-11' : ''
          } ${error ? 'border-red-700 bg-red-50/40' : 'border-outline'}`}
          {...rest}
        />
      </div>

      {error && (
        <p id={errorId} role="alert" className="font-body text-xs font-semibold text-red-700">
          {error}
        </p>
      )}
    </div>
  );
});
