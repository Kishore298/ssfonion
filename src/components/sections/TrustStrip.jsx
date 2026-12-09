import { motion, useReducedMotion } from 'framer-motion';
import { TRUST_STATS } from '../../data/partnerships';
import { staggerContainer, VIEWPORT_ONCE } from '../../lib/animations';
import { StatCard } from '../ui/StatCard';

export function TrustStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="SSF Onion Business Statistics"
      className="bg-primary text-on-tertiary border-y-2 border-outline py-7 sm:py-10 lg:py-12"
    >
      <motion.div
        variants={prefersReducedMotion ? undefined : staggerContainer}
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-8"
      >
        {TRUST_STATS.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </motion.div>
    </section>
  );
}
