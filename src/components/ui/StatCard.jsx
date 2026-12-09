import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { History, MapPin, Scale, Sprout } from 'lucide-react';
import { staggerItem } from '../../lib/animations';

const ICON_MAP = {
  History,
  Sprout,
  MapPin,
  Scale,
};

export function StatCard({ stat }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const Icon = ICON_MAP[stat.iconName] || History;

  const startValue = stat.id === 'legacy' ? 2000 : 0;
  const [displayCount, setDisplayCount] = useState(
    stat.numericTarget ?? 0
  );

  useEffect(() => {
    if (stat.numericTarget === null || prefersReducedMotion || !isInView) {
      if (stat.numericTarget !== null) {
        setDisplayCount(stat.numericTarget);
      }
      return;
    }

    const controls = animate(startValue, stat.numericTarget, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayCount(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, startValue, stat.numericTarget]);

  const headingText =
    stat.numericTarget === null
      ? stat.staticLabel
      : `${stat.prefix}${displayCount}${stat.suffix}`;

  return (
    <motion.div
      ref={ref}
      variants={staggerItem}
      className="flex flex-col items-start gap-2 sm:gap-3 p-3 sm:p-5 rounded-xl bg-primary-dark/30 border border-on-tertiary/25 lg:bg-transparent lg:border-0 lg:p-0 h-full"
    >
      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-surface text-primary border-2 border-on-surface flex items-center justify-center shadow-[2px_2px_0_#141414] sm:shadow-[3px_3px_0_#141414] shrink-0">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.4} aria-hidden="true" />
      </div>
      <h2 className="font-headline text-[17px] leading-tight sm:text-headline-sm uppercase text-on-tertiary tracking-wide tabular-nums">
        {headingText}
      </h2>
      <p className="font-body text-[11.5px] leading-snug sm:text-body-sm text-on-tertiary/90 sm:leading-relaxed">
        {stat.description}
      </p>
    </motion.div>
  );
}
