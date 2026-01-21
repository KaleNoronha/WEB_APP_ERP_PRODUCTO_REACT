/**
 * Button - Componente de botón reutilizable
 * Variantes: primary, secondary, danger, ghost
 * Tamaños: sm, md, lg
 */

const variants = {
  primary: 'bg-steam-accent text-white hover:bg-steam-accent-dark disabled:bg-gray-300',
  secondary: 'bg-steam-blue-light text-steam-text hover:bg-steam-blue',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  ghost: 'bg-transparent text-steam-text-muted hover:bg-steam-blue-light',
  outline: 'bg-transparent border border-steam-blue-light text-steam-text hover:bg-steam-blue-light',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  disabled = false,
  className = '',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-200 disabled:cursor-not-allowed';
  
  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={size === 'sm' ? 14 : size === 'lg' ? 20 : 16} />}
    </button>
  );
}
