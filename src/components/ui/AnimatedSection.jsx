import { motion, useReducedMotion } from 'framer-motion';
import { fadeUp, VIEWPORT_ONCE } from '../../lib/animations';

export function AnimatedSection({
  children,
  className = '',
  delay = 0,
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <Component
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </Component>
  );
}
