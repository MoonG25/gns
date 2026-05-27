import { forwardRef, useId, useState, type ButtonHTMLAttributes } from 'react';

import { cn } from '../lib/cn';

type ToggleBaseProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'aria-label' | 'onChange'
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: string;
  onCheckedChange?: (checked: boolean) => void;
};

type ToggleWithLabel = ToggleBaseProps & {
  'aria-label'?: string;
  label: string;
};

type ToggleIconOnly = ToggleBaseProps & {
  'aria-label': string;
  label?: undefined;
};

export type ToggleProps = ToggleWithLabel | ToggleIconOnly;

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  function Toggle(
    {
      checked,
      className,
      defaultChecked = false,
      disabled = false,
      label,
      onCheckedChange,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isControlled = typeof checked === 'boolean';
    const isChecked = isControlled ? checked : internalChecked;

    return (
      <div className={cn('inline-flex items-center gap-3', className)}>
        <button
          {...props}
          ref={ref}
          aria-checked={isChecked}
          aria-labelledby={label ? `${generatedId}-label` : undefined}
          className="inline-flex min-h-touch-md min-w-touch-md items-center justify-center rounded-full border border-transparent bg-transparent p-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={disabled}
          onClick={(event) => {
            props.onClick?.(event);
            if (event.defaultPrevented || disabled) {
              return;
            }

            const nextValue = !isChecked;
            if (!isControlled) {
              setInternalChecked(nextValue);
            }
            onCheckedChange?.(nextValue);
          }}
          role="switch"
          type="button"
        >
          <span
            aria-hidden="true"
            className={cn(
              'relative inline-flex h-6 w-11 items-center rounded-full border transition lg:h-[18px] lg:w-8',
              isChecked ? 'border-accent bg-accent' : 'border-line bg-paper-hi',
            )}
          >
            <span
              className={cn(
                'absolute left-1 inline-block size-4 rounded-full bg-paper shadow-card transition lg:size-[14px]',
                isChecked
                  ? 'translate-x-5 lg:translate-x-[14px]'
                  : 'translate-x-0',
              )}
            />
          </span>
        </button>
        {label ? (
          <span className="text-sm text-ink" id={`${generatedId}-label`}>
            {label}
          </span>
        ) : null}
      </div>
    );
  },
);
