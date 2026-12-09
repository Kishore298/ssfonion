import { motion, useReducedMotion } from 'framer-motion';
import { PARTNERSHIP_MODELS } from '../../data/partnerships';
import { staggerContainer, VIEWPORT_ONCE } from '../../lib/animations';
import { PartnershipCard } from '../ui/PartnershipCard';
import { SectionHeading } from '../ui/SectionHeading';

export function PartnershipModels({ onSelectPartnership }) {
  const prefersReducedMotion = useReducedMotion();

  const handleSelect = (model) => {
    onSelectPartnership(model.bookingOptionValue);
    const formEl = document.getElementById('lead-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="models" className="py-10 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Structured Load Tiers"
          title="Choose How You Want to Trade With SSF Onion"
          description="Whether you want to buy a full truckload or start with just 2 tons, we have a structured booking model for you."
          className="mb-8 sm:mb-12 lg:mb-14"
        />

        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-6 lg:gap-7 items-stretch pt-3 sm:pt-4"
        >
          {PARTNERSHIP_MODELS.map((model) => (
            <PartnershipCard
              key={model.id}
              model={model}
              onSelectModel={handleSelect}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
