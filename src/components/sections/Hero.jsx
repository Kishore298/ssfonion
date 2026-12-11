import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { EASE_OUT, heroImageEntrance } from '../../lib/animations';
import { Button } from '../ui/Button';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeSlide = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden py-6 sm:py-12 lg:py-16 xl:py-20"
    >
      {/* Subtle warm editorial corner accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-secondary/35 blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-primary/10 blur-3xl -z-10"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">
        {/* Left Column: Eyebrow, Staggered Headline, Description, CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-3.5 sm:gap-5 lg:gap-6">
          <motion.div
            {...(prefersReducedMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.4, ease: EASE_OUT },
                })}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-secondary text-on-secondary border-2 border-outline px-3 sm:px-4 py-1 sm:py-1.5 shadow-[3px_3px_0_#A9470A]"
          >
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="font-label text-[10.5px] sm:text-label-sm uppercase tracking-wider">
              Trusted in Wholesale Onion Trade Since 1992
            </span>
          </motion.div>

          <h1 className="font-headline text-[28px] leading-[33px] min-[390px]:text-[31px] min-[390px]:leading-[36px] md:text-[46px] md:leading-[52px] lg:text-display-lg uppercase text-on-surface text-balance">
            <motion.span className="block" {...fadeSlide(0.06)}>
              Direct From Nashik &amp; Key Growing States to Your Local Market.
            </motion.span>
            <motion.span className="block text-primary mt-0.5 sm:mt-1" {...fadeSlide(0.16)}>
              No 30-Ton Burden.
            </motion.span>
          </h1>

          <motion.p
            {...fadeSlide(0.24)}
            className="font-body text-[14.5px] leading-[22px] sm:text-body-lg text-muted max-w-prose text-pretty"
          >
            Start or scale your wholesale onion business with low investment, zero logistical risk,
            and daily cash rotation—through Tamil Nadu&apos;s 5-Zone Stock Booking Network.
          </motion.p>

          <motion.div
            {...fadeSlide(0.32)}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto pt-0.5 sm:pt-1"
          >
            <Button
              href="#lead-form"
              variant="primary"
              className="px-5 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-label-lg justify-center"
            >
              <span>Book Your Load Now</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </Button>

            <Button
              href="#models"
              variant="secondary"
              className="px-5 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-label-lg justify-center"
            >
              <span>Explore Partnership Models</span>
            </Button>
          </motion.div>

          <motion.div
            {...fadeSlide(0.38)}
            className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 pt-0.5 text-muted font-body text-xs sm:text-body-sm"
          >
            <span className="inline-flex items-center gap-1.5 font-semibold text-on-surface">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-primary inline-block" />
              2–3 Tons to 30-Ton Loads
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-on-surface">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" aria-hidden="true" />
              5 Tamil Nadu Booking Zones
            </span>
          </motion.div>
        </div>

        {/* Right Column: High-Quality Wholesale Onion Photo + Brand Emblem + Route Journey */}
        <motion.div
          variants={prefersReducedMotion ? undefined : heroImageEntrance}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          className="lg:col-span-5 max-w-xl w-full mx-auto lg:max-w-none"
        >
          <div className="relative rounded-xl bg-secondary border-2 border-outline p-3 sm:p-5 lg:p-6 shadow-brutal-lg flex flex-col gap-3 sm:gap-4">
            {/* Top Tag + Authentic Brand Seal */}
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-tertiary text-on-tertiary border-2 border-outline px-3 sm:px-3.5 py-0.5 sm:py-1 shadow-[2px_2px_0_#141414]">
                <span className="font-label text-[10.5px] sm:text-label-sm uppercase tracking-wider">
                  5-Zone Stock Booking Network
                </span>
              </div>
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-surface border-2 border-outline shadow-brutal-sm overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src="/assets/ssf-logo.png"
                  alt="SSF Onion Verified Wholesale Seal"
                  className="w-full h-full object-contain scale-[1.5]"
                />
              </div>
            </div>

            {/* Large Fresh Red Nashik Onions Wholesale Sacks Photograph */}
            <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] rounded-lg overflow-hidden border-2 border-outline shadow-brutal bg-surface-warm">
              <img
                src="/assets/nashik-red-onions.jpg"
                alt="Fresh red Nashik onions overflowing from burlap and red mesh wholesale sacks at an Indian mandi"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 sm:bottom-2.5 sm:left-2.5 sm:right-2.5 rounded-md bg-surface/95 backdrop-blur-xs border border-outline px-2.5 sm:px-3 py-1.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                <span className="font-label text-[10.5px] sm:text-xs uppercase text-on-surface tracking-wide">
                  Direct Mandi-Grade Red Onions
                </span>
                <span className="font-label text-[10.5px] sm:text-xs uppercase text-primary font-extrabold">
                  Nashik Origin
                </span>
              </div>
            </div>

            {/* Visual Supply Journey: Nashik -> Tamil Nadu */}
            <div className="w-full rounded-md bg-surface-container border-2 border-outline px-3 sm:px-4 py-2.5 sm:py-3 shadow-[3px_3px_0_#A9470A]">
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-primary inline-block" />
                  <div className="flex flex-col leading-tight">
                    <span className="font-title text-sm sm:text-title-md text-on-surface">
                      Nashik
                    </span>
                    <span className="font-body text-[10px] sm:text-[11px] text-muted font-semibold">
                      Origin States
                    </span>
                  </div>
                </div>

                <div className="flex-1 flex items-center gap-1 sm:gap-1.5 px-1 sm:px-2 min-w-[56px]">
                  <div className="h-0.5 flex-1 border-t-2 border-dashed border-outline" />
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-secondary border-2 border-outline flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4 text-primary" strokeWidth={2.4} aria-hidden="true" />
                  </div>
                  <div className="h-0.5 flex-1 border-t-2 border-dashed border-outline" />
                </div>

                <div className="flex items-center gap-1.5 shrink-0 text-right">
                  <div className="flex flex-col leading-tight">
                    <span className="font-title text-sm sm:text-title-md text-primary">
                      Tamil Nadu
                    </span>
                    <span className="font-body text-[10px] sm:text-[11px] text-muted font-semibold">
                      5 Booking Zones
                    </span>
                  </div>
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-tertiary inline-block" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
