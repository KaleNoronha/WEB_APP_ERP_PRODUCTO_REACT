/**
 * Card - Contenedor con estilos de tarjeta
 * Variantes: default, elevated, bordered
 */

const variants = {
  default: 'bg-white rounded-lg border border-gray-200',
  elevated: 'bg-white rounded-xl shadow-md border border-gray-200',
  bordered: 'bg-white rounded-lg border-2 border-gray-300',
  flat: 'bg-gray-50 rounded-lg',
};

export default function Card({
  children,
  variant = 'default',
  padding = 'md',
  className = '',
  ...props
}) {
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  return (
    <div
      className={`${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// Subcomponentes para estructura
Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div className={`border-b border-gray-200 pb-3 mb-4 ${className}`}>
      {children}
    </div>
  );
};

Card.Title = function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`text-lg font-semibold text-gray-800 ${className}`}>
      {children}
    </h3>
  );
};

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={className}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`border-t border-gray-200 pt-3 mt-4 ${className}`}>
      {children}
    </div>
  );
};
