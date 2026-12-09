import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Navigation } from 'lucide-react';
import { ZONES } from '../../data/zones';
import { Button } from '../ui/Button';

export function ZoneSelector({ activeZone, onSelectZone, onBookZone }) {
  const prefersReducedMotion = useReducedMotion();

  const handleKeyDown = (e, index) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      onSelectZone(ZONES[(index + 1) % ZONES.length]);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      onSelectZone(ZONES[(index - 1 + ZONES.length) % ZONES.length]);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 lg:grid-cols-1 gap-4 sm:gap-5 items-start">
      {/* Mobile: 2-col touch grid (zero horizontal overflow) | Tablet: 5-col vertical list | Desktop: full vertical list */}
      <div
        role="tablist"
        aria-label="Tamil Nadu Distribution Zones"
        className="md:col-span-5 lg:col-span-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-1 gap-2 sm:gap-3"
      >
        {ZONES.map((zone, index) => {
          const isActive = zone.id === activeZone.id;
          const isFifthOnMobile = index === ZONES.length - 1;
          return (
            <button
              key={zone.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectZone(zone)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-1 md:gap-3 rounded-xl md:rounded-full border-2 border-outline px-3 py-2 sm:px-3.5 sm:py-2.5 md:px-5 md:py-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface ${
                isFifthOnMobile ? 'col-span-2 sm:col-span-1' : ''
              } ${
                isActive
                  ? 'bg-primary text-on-primary shadow-brutal-dark -translate-y-0.5'
                  : 'bg-surface-container text-on-surface shadow-brutal hover:bg-surface'
              }`}
            >
              <span className="flex items-center gap-2 md:gap-3 min-w-0">
                <span
                  className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full border-2 font-headline text-sm sm:text-base md:text-headline-sm flex items-center justify-center shrink-0 ${
                    isActive
                      ? 'bg-surface text-primary border-on-surface'
                      : 'bg-surface text-primary border-outline'
                  }`}
                >
                  {zone.number}
                </span>
                <span className="font-title text-[13px] sm:text-sm md:text-title-md truncate md:whitespace-nowrap">
                  {zone.name}
                </span>
              </span>
              <span
                className={`font-label text-[10px] sm:text-[11px] md:text-label-sm uppercase pl-8 md:pl-0 md:whitespace-nowrap ${
                  isActive ? 'text-on-primary/95' : 'text-muted'
                }`}
              >
                {zone.region}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Zone Details Card */}
      <div className="md:col-span-7 lg:col-span-1 rounded-xl bg-surface-container border-2 border-outline p-4 sm:p-6 shadow-brutal h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeZone.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            className="flex flex-col gap-2.5 sm:gap-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-primary font-label text-xs sm:text-label-sm uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>Stock Booking Point #{activeZone.number}</span>
              </div>
              <span className="rounded-full bg-secondary border border-outline px-2.5 sm:px-3 py-0.5 font-label text-[11px] sm:text-xs text-on-secondary">
                {activeZone.region}
              </span>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-headline text-2xl sm:text-headline-md uppercase text-on-surface">
                  {activeZone.name}
                </h3>
                <span className="rounded-full bg-surface border border-outline px-2.5 py-0.5 font-label text-[11px] uppercase text-primary">
                  Hub: {activeZone.hubDistrictName}
                </span>
              </div>
              <p className="font-label text-xs sm:text-label-sm text-primary flex items-center gap-1.5 mt-0.5 sm:mt-1">
                <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{activeZone.hubFocus}</span>
              </p>
            </div>

            <p className="font-body text-sm sm:text-body-md text-muted leading-relaxed">
              {activeZone.description}
            </p>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <span className="font-body text-[11.5px] sm:text-xs font-semibold text-muted">
                Selecting a zone updates the booking form below.
              </span>
              <Button
                type="button"
                variant="primary"
                onClick={() => onBookZone(activeZone)}
                className="w-full sm:w-auto px-5 py-2.5 text-sm sm:text-label-md justify-center"
              >
                <span>Book {activeZone.shortName} Load</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
