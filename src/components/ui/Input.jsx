/**
 * Input - Campo de entrada reutilizable
 */
import { forwardRef } from 'react';

const Input = forwardRef(function Input({
  label,
  error,
  icon: Icon,
  iconPosition = 'left',
  size = 'md',
  className = '',
  ...props
}, ref) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-4 py-3 text-base',
  };

  const baseStyles = 'w-full border rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-steam-accent focus:border-transparent bg-steam-blue-dark text-steam-text border-steam-blue-light placeholder-steam-text-muted';
  const errorStyles = error ? 'border-red-500' : '';
  const iconPadding = Icon ? (iconPosition === 'left' ? 'pl-10' : 'pr-10') : '';

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && iconPosition === 'left' && (
          <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        )}
        <input
          ref={ref}
          className={`${baseStyles} ${sizes[size]} ${errorStyles} ${iconPadding} ${className}`}
          {...props}
        />
        {Icon && iconPosition === 'right' && (
          <Icon size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
        )}
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
});

export default Input;
