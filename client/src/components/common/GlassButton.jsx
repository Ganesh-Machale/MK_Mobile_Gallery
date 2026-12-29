import { Link } from 'react-router-dom';

export default function GlassButton({
  children,
  variant = 'primary',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/60';

  const variantStyles =
    variant === 'primary'
      ? 'btn-electric'
      : variant === 'secondary'
      ? 'btn-glass'
      : 'text-[#B8C4D8] hover:text-white hover:bg-white/5';

  const combined = `${baseStyles} ${variantStyles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={combined} {...props}>
      {children}
    </button>
  );
}
