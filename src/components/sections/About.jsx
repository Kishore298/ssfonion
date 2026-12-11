import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, ArrowDown, CheckCircle2, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { BARRIER_BREAKDOWN } from '../../data/partnerships';
import { staggerContainer, staggerItem, VIEWPORT_ONCE } from '../../lib/animations';
import { AnimatedSection } from '../ui/AnimatedSection';

const ENTRY_BARRIERS = [
  'Heavy upfront capital requirements',
  'Large godown and storage space requirements',
  'High daily selling-capacity pressure',
  'Significant financial investment risk for smaller traders',
];

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    label: 'Est. 1992 Legacy',
    detail: '30+ years of direct mandi procurement & grading',
  },
  {
    icon: MapPin,
    label: 'Koyambedu Hub',
    detail: 'Wholesale base at Periyar Vegetable Market, Chennai',
  },
];

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const originModel = BARRIER_BREAKDOWN[0];
  const flexibleTiers = BARRIER_BREAKDOWN.slice(1);

  return (
    <section id="about" className="py-10 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-stretch">
        {/* Left Editorial Copy */}
        <AnimatedSection className="lg:col-span-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3.5 sm:gap-5">
            <span className="inline-flex w-fit items-center rounded-full bg-secondary text-on-secondary border-2 border-outline px-3 sm:px-3.5 py-0.5 sm:py-1 font-label text-[11px] sm:text-label-sm uppercase tracking-wider shadow-brutal-sm">
              About SSF Onion • Est. 1992
            </span>

            <h2 className="font-headline text-[25px] leading-[30px] sm:text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface text-balance">
              Who Said You Need a 30-Ton Truckload to Become a Wholesale Onion Trader?
            </h2>

            <p className="font-body text-sm sm:text-body-md text-on-surface max-w-prose text-pretty leading-relaxed">
              Since 1992, SSF Onion has been sourcing premium-grade onions directly from Nashik
              (Maharashtra) and major onion-producing states across India to supply Tamil Nadu&apos;s
              wholesale markets.
            </p>

            {/* The 30-Ton Barrier Explanation */}
            <div className="rounded-xl bg-surface-container border-2 border-outline p-4 sm:p-5 shadow-brutal flex flex-col gap-2.5 sm:gap-3">
              <div className="flex items-start gap-2 text-primary font-label text-xs sm:text-label-md uppercase tracking-wide leading-snug">
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 shrink-0" aria-hidden="true" />
                <span>Why Traders Hesitate: The 30-Ton Entry Barrier</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                {ENTRY_BARRIERS.map((barrier) => (
                  <li
                    key={barrier}
                    className="flex items-start gap-2 font-body text-xs sm:text-body-sm text-muted leading-snug"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>{barrier}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-2.5 sm:gap-3 rounded-xl bg-secondary/50 border-2 border-outline p-3.5 sm:p-4">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary mt-0.5 shrink-0" aria-hidden="true" />
              <p className="font-body text-xs sm:text-body-md text-on-surface text-pretty leading-relaxed">
                SSF Onion removes this barrier through flexible sourcing and structured partnership
                models—enabling small and mid-sized traders across Tamil Nadu to access direct
                origin supply without heavy capital lock-in.
              </p>
            </div>
          </div>

          {/* Grounded Wholesale Trust Proof Cards — balances left/right editorial height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-surface-container border-2 border-outline-subtle p-4 flex items-start gap-3"
                >
                  <div className="w-9 h-9 rounded-full bg-secondary border border-outline flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-xs uppercase text-primary tracking-wide">
                      {item.label}
                    </p>
                    <p className="font-body text-xs text-muted leading-snug mt-0.5">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* Right Column: Breaking the 30-Ton Barrier Visual Flow + Loading Photo */}
        <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6 items-stretch">
          <AnimatedSection
            delay={0.08}
            className="rounded-xl bg-surface-container border-2 border-outline p-3.5 sm:p-6 shadow-brutal h-full flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-5">
              <span className="font-label text-xs sm:text-label-sm uppercase text-primary tracking-wider">
                Breaking the 30-Ton Barrier
              </span>
              <span className="rounded-full bg-secondary border-2 border-outline px-2.5 sm:px-3 py-0.5 font-label text-[11px] sm:text-label-sm text-on-secondary">
                Flexible Sourcing Tiers
              </span>
            </div>

            {/* Origin Full Truckload Block */}
            <div className="rounded-lg bg-secondary/70 border-2 border-outline p-3 sm:p-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary text-on-primary border-2 border-on-surface flex items-center justify-center shrink-0 shadow-[2px_2px_0_#141414]">
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-headline text-lg sm:text-headline-sm uppercase text-on-surface">
                      {originModel.tonnage}
                    </span>
                    <span className="font-label text-[11px] sm:text-label-sm uppercase text-primary">
                      {originModel.title}
                    </span>
                  </div>
                  <p className="font-body text-[11.5px] leading-snug sm:text-body-sm text-on-surface/85">
                    {originModel.detail}
                  </p>
                </div>
              </div>
            </div>

            {/* Progressive Split Connector */}
            <div className="flex items-center justify-center py-2 sm:py-2.5 text-primary">
              <div className="flex items-center gap-1.5 rounded-full bg-surface border border-outline px-2.5 sm:px-3 py-0.5 sm:py-1 font-label text-[10.5px] sm:text-xs uppercase text-center">
                <ArrowDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" aria-hidden="true" />
                <span>Split Into Accessible Wholesale Shares</span>
              </div>
            </div>

            {/* Three Flexible Breakdown Steps */}
            <motion.div
              variants={prefersReducedMotion ? undefined : staggerContainer}
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="flex flex-col gap-2 sm:gap-3"
            >
              {flexibleTiers.map((tier, idx) => (
                <motion.div
                  key={tier.step}
                  variants={prefersReducedMotion ? undefined : staggerItem}
                  className={`rounded-lg border-2 border-outline p-2.5 sm:p-3.5 flex items-center gap-2.5 sm:gap-3 ${
                    idx === 1 ? 'bg-secondary/60' : 'bg-surface'
                  }`}
                >
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-primary text-on-primary font-headline text-base sm:text-headline-sm flex items-center justify-center shrink-0">
                    {tier.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 sm:gap-x-2">
                      <span className="font-headline text-base sm:text-lg uppercase text-on-surface leading-tight">
                        {tier.tonnage}
                      </span>
                      <span className="font-label text-[11px] sm:text-xs uppercase text-primary">
                        — {tier.title}
                      </span>
                    </div>
                    <p className="font-body text-[11.5px] leading-snug sm:text-body-sm text-muted">
                      {tier.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatedSection>

          {/* Wholesale Loading & Transport Photograph */}
          <AnimatedSection
            delay={0.14}
            className="rounded-xl overflow-hidden border-2 border-outline shadow-brutal bg-surface-container h-full flex flex-col"
          >
            <div className="relative aspect-[16/9] md:aspect-auto md:flex-1 lg:aspect-[16/10] w-full min-h-[190px] overflow-hidden">
              <img
                src="/assets/onion-truck-loading.jpg"
                alt="Workers loading fresh red Nashik onion sacks onto a wholesale transport truck at the market bay"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:right-auto rounded-md bg-surface/95 border border-outline px-2.5 sm:px-3 py-1 sm:py-1.5">
                <span className="font-label text-[10.5px] sm:text-xs uppercase text-on-surface">
                  Direct Origin Dispatch • Nashik &amp; Major Growing States
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
