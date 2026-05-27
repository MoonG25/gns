import {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from 'react';

import { cn } from '../lib/cn';

type ButtonVariant = 'default' | 'primary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type SharedButtonProps = {
  children?: ReactNode;
  fullWidth?: boolean;
  icon?: ReactNode;
  loading?: boolean;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

type IconOnlyButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
    'aria-label': string;
    children?: never;
    icon: ReactNode;
    iconOnly: true;
  };

type StandardButtonProps = SharedButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    iconOnly?: false;
  };

export type ButtonProps = IconOnlyButtonProps | StandardButtonProps;

const BUTTON_BASE =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap border font-mono uppercase tracking-[0.14em] transition active:translate-y-px focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/20 disabled:cursor-not-allowed disabled:opacity-40';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  default: 'border-line bg-paper text-ink hover:bg-ink hover:text-paper',
  primary: 'border-accent bg-accent text-accent-on hover:brightness-95',
  ghost:
    'border-line-2 bg-transparent text-ink-2 hover:border-line hover:bg-paper-hi hover:text-ink',
  danger: 'border-danger bg-paper text-danger hover:bg-danger hover:text-paper',
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-touch-sm px-3 text-[11px] lg:min-h-8 lg:px-3',
  md: 'min-h-touch-md px-4 text-xs lg:min-h-9 lg:px-4',
  lg: 'min-h-touch-lg px-5 text-sm lg:min-h-11 lg:px-5',
};

const ICON_ONLY_SIZE: Record<ButtonSize, string> = {
  sm: 'min-w-touch-sm px-0 lg:min-w-8',
  md: 'min-w-touch-md px-0 lg:min-w-9',
  lg: 'min-w-touch-md px-0 lg:min-w-11',
};

const NOTCH_STYLE: CSSProperties = {
  clipPath:
    'polygon(0 8px, 8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      children,
      className,
      disabled = false,
      fullWidth,
      icon,
      iconOnly = false,
      loading = false,
      size = 'md',
      style,
      type = 'button',
      variant = 'default',
      ...props
    },
    ref,
  ) {
    const isDisabled = disabled || loading;
    const shouldFillWidth = fullWidth ?? type === 'submit';

    return (
      <button
        {...props}
        ref={ref}
        aria-busy={loading || undefined}
        className={cn(
          BUTTON_BASE,
          BUTTON_VARIANTS[variant],
          BUTTON_SIZES[size],
          iconOnly && ICON_ONLY_SIZE[size],
          shouldFillWidth && 'w-full',
          className,
        )}
        disabled={isDisabled}
        style={{ ...NOTCH_STYLE, ...style }}
        type={type}
      >
        {loading ? (
          <span
            aria-hidden="true"
            className="inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
          />
        ) : null}
        {icon ? (
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center"
          >
            {icon}
          </span>
        ) : null}
        {iconOnly ? (
          <span className="sr-only">{props['aria-label']}</span>
        ) : (
          children
        )}
      </button>
    );
  },
);
