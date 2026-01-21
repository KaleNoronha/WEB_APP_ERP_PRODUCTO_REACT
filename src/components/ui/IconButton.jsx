/**
 * IconButton - Botón con solo icono
 * Usado para acciones como editar, eliminar, cerrar, etc.
 */

const variants = {
  default: 'text-steam-text-muted hover:bg-steam-blue-light hover:text-steam-text',
  primary: 'text-steam-text-muted hover:bg-steam-accent/20 hover:text-steam-accent',
  danger: 'text-steam-text-muted hover:bg-red-100 hover:text-red-500',
  success: 'text-steam-text-muted hover:bg-steam-green/20 hover:text-steam-green-light',
};

const sizes = {
  sm: 'p-1',
  md: 'p-2',
  lg: 'p-3',
};

const shapes = {
  rounded: 'rounded-md',
  circle: 'rounded-full',
};

export default function IconButton({
  icon: Icon,
  variant = 'default',
  size = 'md',
  shape = 'circle',
  iconSize,
  title,
  className = '',
  ...props
}) {
  const defaultIconSize = size === 'sm' ? 14 : size === 'lg' ? 24 : 18;
  
  return (
    <button
      title={title}
      className={`${sizes[size]} ${shapes[shape]} ${variants[variant]} transition-colors duration-200 ${className}`}
      {...props}
    >
      <Icon size={iconSize || defaultIconSize} />
    </button>
  );
}
