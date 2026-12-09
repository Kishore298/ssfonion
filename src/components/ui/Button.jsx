import { motion, useReducedMotion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-primary text-on-primary border-2 border-outline shadow-brutal hover:bg-primary-hover',
  secondary:
    'bg-surface-container text-primary border-2 border-outline shadow-brutal hover:bg-secondary hover:text-on-secondary',
  darkShadow:
    'bg-primary text-on-primary border-2 border-outline shadow-brutal-dark hover:bg-primary-hover',
  whatsapp:
    'bg-whatsapp text-on-whatsapp border-2 border-outline shadow-brutal hover:bg-whatsapp-hover',
};

export function Button({
  children,
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  disabled = false,
  onClick,
  ...rest
}) {
  const prefersReducedMotion = useReducedMotion();

  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full font-label transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-60 disabled:cursor-not-allowed';

  const variantClasses = VARIANTS[variant] || VARIANTS.primary;
  const combinedClasses = `${baseClasses} ${variantClasses} ${className}`;

  const motionProps = prefersReducedMotion
    ? {}
    : {
        whileHover: disabled ? undefined : { y: -2 },
        whileTap: disabled ? undefined : { x: 2, y: 2 },
        transition: { duration: 0.14, ease: 'easeOut' },
      };

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        className={combinedClasses}
        {...motionProps}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClasses}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
