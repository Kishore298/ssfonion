import { motion, useReducedMotion } from 'framer-motion';
import { IndianRupee, ShieldCheck, Wallet } from 'lucide-react';
import { cardHoverMotion, staggerItem } from '../../lib/animations';

const ICON_MAP = {
  Wallet,
  ShieldCheck,
  IndianRupee,
};

export function FeatureCard({ item }) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICON_MAP[item.iconName] || ShieldCheck;

  return (
    <motion.article
      variants={staggerItem}
      whileHover={prefersReducedMotion ? undefined : cardHoverMotion}
      className="rounded-xl bg-surface text-on-surface border-2 border-outline p-4 sm:p-6 lg:p-7 shadow-brutal flex flex-row sm:flex-col items-start gap-3.5 sm:gap-4 h-full transition-shadow duration-200 hover:shadow-brutal-lg"
    >
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary border-2 border-outline flex items-center justify-center shadow-brutal-sm shrink-0">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" strokeWidth={2.4} aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1 sm:gap-2 min-w-0">
        <h3 className="font-headline text-lg sm:text-headline-sm uppercase text-on-surface tracking-wide">
          {item.title}
        </h3>
        <p className="font-body text-sm sm:text-body-md text-muted text-pretty leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
