/**
 * Badge - Etiquetas/chips para estados, categorías, etc.
 */

const variants = {
  default: 'bg-steam-blue-light text-steam-text',
  primary: 'bg-steam-accent/20 text-steam-accent',
  success: 'bg-steam-green/20 text-steam-green-light',
  warning: 'bg-yellow-100 text-yellow-800',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-blue-100 text-blue-700',
  purple: 'bg-purple-100 text-purple-700',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  rounded = 'full',
  icon: Icon,
  className = '',
}) {
  const roundedStyles = {
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold ${variants[variant]} ${sizes[size]} ${roundedStyles[rounded]} ${className}`}
    >
      {Icon && <Icon size={size === 'sm' ? 10 : 12} />}
      {children}
    </span>
  );
}
