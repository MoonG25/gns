import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';

import { cn } from '../lib/cn';

export type InputStatus = 'idle' | 'checking' | 'success' | 'error' | 'warn';

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'prefix' | 'size'
> & {
  helper?: string;
  label?: string;
  prefix?: ReactNode;
  status?: InputStatus;
  suffix?: ReactNode;
};

const STATUS_STYLES: Record<InputStatus, string> = {
  idle: 'border-line-2 focus-within:border-line',
  checking: 'border-line focus-within:border-line',
  success: 'border-success focus-within:border-success',
  error: 'border-danger focus-within:border-danger',
  warn: 'border-warn focus-within:border-warn',
};

const HELPER_STYLES: Record<InputStatus, string> = {
  idle: 'text-ink-3',
  checking: 'text-ink-2',
  success: 'text-success',
  error: 'text-danger',
  warn: 'text-warn',
};

function InputStatusAdornment({ status }: { status: InputStatus }): ReactNode {
  if (status === 'checking') {
    return (
      <span
        aria-hidden="true"
        className="inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent text-ink-3"
      />
    );
  }

  if (status === 'success') {
    return (
      <span aria-hidden="true" className="text-success">
        ✓
      </span>
    );
  }

  if (status === 'error') {
    return (
      <span aria-hidden="true" className="text-danger">
        !
      </span>
    );
  }

  if (status === 'warn') {
    return (
      <span aria-hidden="true" className="text-warn">
        !
      </span>
    );
  }

  return null;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    className,
    disabled = false,
    helper,
    id,
    label,
    maxLength,
    prefix,
    status = 'idle',
    suffix,
    type = 'text',
    value,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = helper ? `${inputId}-helper` : undefined;
  const currentLength = typeof value === 'string' ? value.length : undefined;
  const showCounter = typeof maxLength === 'number';
  const isInvalid = status === 'error' || status === 'warn';

  return (
    <div className={cn('flex w-full flex-col gap-2', className)}>
      {label ? (
        <label
          className="font-mono text-xs uppercase tracking-[0.14em] text-ink-2"
          htmlFor={inputId}
        >
          {label}
        </label>
      ) : null}
      <div
        className={cn(
          'flex min-h-touch-md items-center gap-3 rounded-card border bg-paper px-4 py-3 shadow-card transition focus-within:ring-4 focus-within:ring-accent/20',
          disabled && 'bg-paper-2 text-ink-3',
          STATUS_STYLES[status],
        )}
      >
        {prefix ? <span className="shrink-0 text-ink-3">{prefix}</span> : null}
        <input
          {...props}
          ref={ref}
          aria-busy={status === 'checking' || undefined}
          aria-describedby={helperId}
          aria-invalid={isInvalid || undefined}
          className="min-w-0 flex-1 border-0 bg-transparent p-0 text-[16px] text-ink outline-none placeholder:text-ink-4 lg:text-[15px]"
          disabled={disabled}
          id={inputId}
          maxLength={maxLength}
          type={type}
          value={value}
        />
        {suffix ? <span className="shrink-0 text-ink-3">{suffix}</span> : null}
        <InputStatusAdornment status={status} />
      </div>
      {helper || showCounter ? (
        <div className="flex items-center justify-between gap-3 text-xs">
          <p className={cn('min-h-4', HELPER_STYLES[status])} id={helperId}>
            {helper}
          </p>
          {showCounter ? (
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">
              {currentLength ?? 0}/{maxLength}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
