import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

type Props = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Internal route. Renders a router link. */
  to?: string;
  /** External URL. Renders an anchor. */
  href?: string;
  icon?: IconName;
  /** Adds a trailing arrow that nudges on hover. */
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
};

const base =
  'group/btn relative inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium ' +
  'transition-[background-color,box-shadow,transform,color] duration-150 ease-out active:translate-y-px ' +
  'disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-violet-600 text-white shadow-button hover:bg-[#7757FA] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(0,0,0,0.25),0_0_0_1px_rgba(152,129,255,0.8),0_14px_36px_-10px_rgba(124,92,255,0.95)]',
  secondary:
    'bg-white/[0.06] text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.1)] hover:bg-white/[0.11] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_0_1px_rgba(255,255,255,0.18)]',
  ghost: 'text-fg-muted hover:bg-white/[0.06] hover:text-fg',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-[13px]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  icon,
  arrow,
  className,
  type = 'button',
  ...rest
}: Props) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {icon && <Icon name={icon} size={size === 'lg' ? 18 : 16} />}
      {children}
      {arrow && (
        <Icon
          name="arrowRight"
          size={size === 'lg' ? 16 : 14}
          className="transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  );
}

/** Inline text link with an arrow, for "learn more" style actions. */
export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={cn(
        'group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-violet-300 transition-colors hover:text-fg',
        className,
      )}
    >
      {children}
      <Icon name="arrowRight" size={14} className="transition-transform duration-150 group-hover/link:translate-x-0.5" />
    </Link>
  );
}
