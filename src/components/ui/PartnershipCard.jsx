import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cardHoverMotion, staggerItem } from '../../lib/animations';
import { Button } from './Button';

function TruckLoadIndicator({ fillRatio, featured }) {
  const fillWidth = Math.round(38 * fillRatio);
  const bgFill = featured ? '#FCF8EC' : '#FCF8EC';

  return (
    <svg viewBox="0 0 64 36" className="w-11 h-7 sm:w-14 sm:h-9 shrink-0" aria-hidden="true">
      <rect
        x="2"
        y="4"
        width="38"
        height="24"
        rx="4"
        fill={bgFill}
        stroke="#141414"
        strokeWidth="2"
      />
      <rect x="2" y="4" width={fillWidth} height="24" rx="3" fill="#A9470A" />
      <path
        d="M40 12 H52 L58 20 V28 H40 V12 Z"
        fill="#FCF8EC"
        stroke="#141414"
        strokeWidth="2"
      />
      <circle cx="14" cy="30" r="5" fill="#141414" />
      <circle cx="48" cy="30" r="5" fill="#141414" />
    </svg>
  );
}

export function PartnershipCard({ model, onSelectModel }) {
  const prefersReducedMotion = useReducedMotion();
  const isFeatured = Boolean(model.featured);

  return (
    <motion.article
      variants={staggerItem}
      whileHover={prefersReducedMotion ? undefined : cardHoverMotion}
      className={`relative rounded-xl border-2 border-outline flex flex-col justify-between gap-4 sm:gap-6 h-full transition-shadow duration-200 ${
        isFeatured
          ? 'bg-secondary text-on-secondary p-4 pt-6 sm:p-7 lg:p-6 xl:p-8 shadow-brutal-lg md:col-span-2 lg:col-span-1 order-first lg:order-none'
          : 'bg-surface-container text-on-surface-container p-4 sm:p-6 lg:p-6 xl:p-7 shadow-brutal hover:shadow-brutal-lg'
      }`}
    >
      {isFeatured && model.featuredBadge && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-tertiary text-on-tertiary border-2 border-outline px-4 sm:px-5 py-0.5 sm:py-1 shadow-[3px_3px_0_#141414] whitespace-nowrap">
          <span className="font-label text-[11px] sm:text-label-sm uppercase tracking-wider">
            {model.featuredBadge}
          </span>
        </div>
      )}

      <div className={`flex flex-col gap-3 sm:gap-4 ${isFeatured ? 'pt-1 sm:pt-2' : ''}`}>
        <div className="flex items-center justify-between gap-3">
          <TruckLoadIndicator fillRatio={model.fillRatio} featured={isFeatured} />
          <span
            className={`font-headline text-2xl sm:text-headline-md tabular-nums ${
              isFeatured ? 'text-on-secondary' : 'text-primary'
            }`}
          >
            {model.tonnageBadge}
          </span>
        </div>

        <header className="flex flex-col gap-1">
          <h3
            className={`font-headline text-xl sm:text-headline-sm uppercase leading-tight ${
              isFeatured ? 'text-on-secondary' : 'text-on-surface'
            }`}
          >
            {model.title}
            <span className="block font-title text-sm sm:text-title-md normal-case mt-0.5">
              ({model.subtitle})
            </span>
          </h3>
          <p
            className={`font-label text-xs sm:text-label-md ${
              isFeatured ? 'text-on-secondary' : 'text-primary'
            }`}
          >
            {model.minimumQuantity}
          </p>
        </header>

        <div className="flex flex-col gap-1">
          <p
            className={`font-label text-[11px] sm:text-label-sm uppercase tracking-wider ${
              isFeatured ? 'text-on-secondary/80' : 'text-muted'
            }`}
          >
            How It Works
          </p>
          <p
            className={`font-body text-sm sm:text-body-md text-pretty leading-relaxed ${
              isFeatured ? 'text-on-secondary' : 'text-on-surface'
            }`}
          >
            {model.howItWorks}
          </p>
        </div>

        <div
          className={`rounded-md bg-surface border-2 p-3 sm:p-3.5 ${
            isFeatured ? 'border-outline' : 'border-outline-subtle'
          }`}
        >
          <span className="font-label text-[11px] sm:text-label-sm uppercase text-primary block mb-0.5 sm:mb-1">
            Best For
          </span>
          <p className="font-body text-xs sm:text-body-sm text-on-surface leading-snug sm:leading-relaxed">
            {model.bestFor}
          </p>
        </div>
      </div>

      <footer>
        <Button
          type="button"
          variant={isFeatured ? 'darkShadow' : 'secondary'}
          onClick={() => onSelectModel(model)}
          className="w-full px-4 xl:px-6 py-3 sm:py-3.5 text-sm xl:text-label-lg"
        >
          <span>{model.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </Button>
      </footer>
    </motion.article>
  );
}
