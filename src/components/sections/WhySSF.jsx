import { motion, useReducedMotion } from 'framer-motion';
import { WHY_SSF_ITEMS } from '../../data/partnerships';
import { staggerContainer, VIEWPORT_ONCE } from '../../lib/animations';
import { FeatureCard } from '../ui/FeatureCard';
import { SectionHeading } from '../ui/SectionHeading';

export function WhySSF() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-ssf"
      className="bg-surface-container border-y-2 border-outline py-10 sm:py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why SSF Onion"
          title="Built for Traders Who Want Growth Without Heavy Risk"
          className="mb-6 sm:mb-10 lg:mb-12"
        />

        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch [&>*:last-child]:sm:col-span-2 [&>*:last-child]:lg:col-span-1"
        >
          {WHY_SSF_ITEMS.map((item) => (
            <FeatureCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
