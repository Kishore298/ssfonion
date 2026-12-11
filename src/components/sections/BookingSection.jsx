import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONTACT } from '../../data/navigation';
import { LOAD_QUANTITY_OPTIONS } from '../../data/partnerships';
import { ZONES } from '../../data/zones';
import { bookingSchema } from '../../lib/validation';
import { submitBookingEnquiry } from '../../services/bookingService';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Button } from '../ui/Button';
import { FormInput } from '../ui/FormInput';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

const SUPPORTING_BENEFITS = [
  'Daily Nashik Mandi Rates',
  'Instant zone availability',
  'Dispatch schedule shared directly through WhatsApp',
];

export function BookingSection({
  selectedZoneValue,
  selectedLoadQuantity,
  onZoneFormChange,
  onLoadQuantityChange,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [submitState, setSubmitState] = useState({
    status: 'idle', // 'idle' | 'success' | 'error'
    result: null,
    errorMessage: '',
  });

  const {
    register,
    handleSubmit,
    setValue,
    resetField,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      zone: selectedZoneValue || 'Chennai',
      loadQuantity: selectedLoadQuantity || '10–15 Tons (Co-Buying Partner)',
    },
  });

  const watchedQuantity = watch('loadQuantity');

  // Synchronize zone only when external zone prop changes (e.g. from the map)
  useEffect(() => {
    if (selectedZoneValue) {
      setValue('zone', selectedZoneValue, { shouldValidate: true });
    }
  }, [selectedZoneValue, setValue]);

  // Synchronize load quantity only when external prop changes (e.g. from partnership CTAs)
  useEffect(() => {
    if (selectedLoadQuantity) {
      setValue('loadQuantity', selectedLoadQuantity, { shouldValidate: true });
    }
  }, [selectedLoadQuantity, setValue]);

  const onSubmit = async (data) => {
    if (isSubmitting) return;
    setSubmitState({ status: 'idle', result: null, errorMessage: '' });

    try {
      const result = await submitBookingEnquiry(data);
      setSubmitState({
        status: 'success',
        result,
        errorMessage: '',
      });
      if (result.mode === 'api') {
        resetField('fullName');
        resetField('phone');
      }
    } catch (err) {
      setSubmitState({
        status: 'error',
        result: null,
        errorMessage:
          err?.message ||
          'Unable to submit your enquiry right now. Please try again or contact us directly on WhatsApp.',
      });
    }
  };

  const zoneField = register('zone', {
    onChange: (e) => {
      if (onZoneFormChange) {
        onZoneFormChange(e.target.value);
      }
    },
  });

  const loadQuantityField = register('loadQuantity', {
    onChange: (e) => {
      if (onLoadQuantityChange) {
        onLoadQuantityChange(e.target.value);
      }
    },
  });

  return (
    <section id="lead-form" className="py-10 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-start">
        {/* Left Column: Enquiry CTA & Supporting Benefits */}
        <AnimatedSection className="lg:col-span-5 flex flex-col items-start gap-4 sm:gap-5">
          <span className="inline-flex items-center rounded-full bg-secondary text-on-secondary border-2 border-outline px-3 sm:px-3.5 py-0.5 sm:py-1 font-label text-[11px] sm:text-label-sm uppercase tracking-wider shadow-brutal-sm">
            Book Your Wholesale Load
          </span>

          <h2 className="font-headline text-[25px] leading-[30px] sm:text-headline-lg-mobile lg:text-headline-lg uppercase text-on-surface text-balance">
            Ready to Start? Tell Us How Much Load You Need.
          </h2>

          <p className="font-body text-sm sm:text-body-lg text-muted text-pretty leading-relaxed">
            Select your preferred tonnage and zone—our team will get in touch immediately with
            today&apos;s rates and booking details.
          </p>

          {/* Supporting Benefits Card with SSF Onion Mascot Seal */}
          <div className="w-full rounded-xl bg-secondary border-2 border-outline p-3.5 sm:p-5 shadow-brutal flex flex-row items-center gap-3 sm:gap-4">
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-surface border-2 border-outline overflow-hidden flex items-center justify-center shrink-0 shadow-brutal-sm">
              <img
                src="/assets/ssf-logo.png"
                alt="SSF Onion Mascot Emblem"
                loading="lazy"
                className="w-full h-full object-contain scale-[1.5]"
              />
            </div>

            <ul className="flex flex-col gap-1.5 sm:gap-2 min-w-0">
              {SUPPORTING_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2 font-body text-xs sm:text-body-sm font-semibold text-on-secondary leading-snug"
                >
                  <CheckCircle2
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Phone / WhatsApp Contact Strip */}
          <div className="w-full rounded-xl bg-surface-container border-2 border-outline-subtle p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <div>
              <p className="font-label text-[11px] sm:text-label-sm uppercase text-primary">
                Prefer Direct Trade Desk?
              </p>
              <a
                href={BUSINESS_CONTACT.phoneHref}
                className="font-title text-sm sm:text-title-md text-on-surface hover:text-primary transition-colors"
              >
                {BUSINESS_CONTACT.phoneDisplay}
              </a>
            </div>
            <a
              href={`https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                'Hello SSF Onion Team, I would like today’s Nashik mandi rates and zone availability.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-whatsapp text-on-whatsapp border-2 border-outline px-3.5 sm:px-4 py-1.5 sm:py-2 font-label text-xs sm:text-label-sm shadow-brutal-sm hover:bg-whatsapp-hover transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </AnimatedSection>

        {/* Right Column: Booking Form Card */}
        <AnimatedSection delay={0.08} className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-xl bg-surface-container border-2 border-outline p-4 sm:p-7 lg:p-9 shadow-brutal-lg flex flex-col gap-4 sm:gap-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <FormInput
                id="fullName"
                label="Full Name"
                required
                placeholder="Enter your full name"
                error={errors.fullName?.message}
                {...register('fullName')}
              />

              <FormInput
                id="phone"
                label="Phone / WhatsApp Number"
                type="tel"
                inputMode="tel"
                required
                icon={Phone}
                placeholder="Enter your 10-digit mobile number"
                error={errors.phone?.message}
                {...register('phone')}
              />
            </div>

            {/* Select Your Zone */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="zone-select" className="font-label text-label-md text-on-surface">
                Select Your Zone <span className="text-primary">*</span>
              </label>
              <select
                id="zone-select"
                aria-invalid={errors.zone ? 'true' : 'false'}
                className={`w-full rounded-sm bg-surface text-on-surface border-2 px-3.5 sm:px-4 py-2.5 sm:py-3 font-body text-sm sm:text-body-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary ${
                  errors.zone ? 'border-red-700' : 'border-outline'
                }`}
                {...zoneField}
              >
                {ZONES.map((z) => (
                  <option key={z.id} value={z.formValue}>
                    {z.shortName} ({z.region})
                  </option>
                ))}
              </select>
              {errors.zone && (
                <p role="alert" className="font-body text-xs font-semibold text-red-700">
                  {errors.zone.message}
                </p>
              )}
            </div>

            {/* Required Load Quantity */}
            <fieldset className="flex flex-col gap-2">
              <legend className="font-label text-label-md text-on-surface mb-1">
                Required Load Quantity <span className="text-primary">*</span>
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {LOAD_QUANTITY_OPTIONS.map((option) => {
                  const isChecked = watchedQuantity === option.value;
                  return (
                    <label key={option.id} className="cursor-pointer">
                      <input
                        type="radio"
                        value={option.value}
                        className="sr-only"
                        {...loadQuantityField}
                      />
                      <div
                        className={`relative rounded-md border-2 p-3.5 sm:p-4 h-full flex flex-col justify-between gap-2 transition-all duration-150 ${
                          isChecked
                            ? 'bg-secondary border-primary ring-2 ring-primary/30 shadow-[4px_4px_0_#A9470A]'
                            : 'bg-surface border-outline-subtle opacity-85 hover:opacity-100 hover:border-outline hover:bg-secondary/35'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-label text-[10.5px] uppercase tracking-wider rounded-full px-2 py-0.5 ${
                              isChecked
                                ? 'bg-primary text-on-primary'
                                : 'bg-surface-warm text-muted border border-outline-subtle'
                            }`}
                          >
                            {option.badge}
                          </span>

                          <span
                            aria-hidden="true"
                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                              isChecked
                                ? 'bg-primary border-primary text-on-primary'
                                : 'bg-white border-outline/50'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" strokeWidth={3} />}
                          </span>
                        </div>

                        <div>
                          <span className="block font-headline text-headline-sm text-on-surface leading-tight">
                            {option.shortTitle}
                          </span>
                          <span className="block font-body text-xs sm:text-body-sm text-on-surface">
                            {option.subtitle}
                          </span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
              {errors.loadQuantity && (
                <p role="alert" className="font-body text-xs font-semibold text-red-700">
                  {errors.loadQuantity.message}
                </p>
              )}
            </fieldset>

            {/* Submit CTA */}
            <Button
              type="submit"
              variant="darkShadow"
              disabled={isSubmitting}
              className="w-full px-5 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-label-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  <span>Submitting Booking Request...</span>
                </>
              ) : (
                <>
                  <span>Get Instant Quote &amp; Booking Details</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </>
              )}
            </Button>

            {/* Error or Submission Feedback */}
            <AnimatePresence mode="wait">
              {submitState.status === 'error' && (
                <motion.div
                  key="submit-error"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="alert"
                  className="rounded-md bg-red-50 border-2 border-red-700 p-4 text-red-900 flex items-start gap-3"
                >
                  <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="font-body text-body-sm">
                    <p className="font-bold">Submission could not be completed</p>
                    <p className="mt-0.5">{submitState.errorMessage}</p>
                  </div>
                </motion.div>
              )}

              {submitState.status === 'success' && submitState.result && (
                <motion.div
                  key="submit-success"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="rounded-md bg-secondary/80 border-2 border-outline p-4 sm:p-5 text-on-secondary flex flex-col gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="font-body text-body-sm leading-relaxed">
                      <p className="font-bold text-on-surface">
                        {submitState.result.mode === 'api'
                          ? 'Thank you! Your booking enquiry has been saved.'
                          : submitState.result.popupBlocked
                          ? 'Enquiry ready — tap below to send on WhatsApp.'
                          : 'WhatsApp enquiry opened! Our team will reply shortly.'}
                      </p>
                      <p className="mt-1">
                        Our zonal coordinator for{' '}
                        <strong>{submitState.result.payload.zone} Zone</strong> (
                        <strong>{submitState.result.payload.loadQuantity}</strong>) will reach out
                        shortly with today&apos;s Nashik mandi rates and dispatch slot details.
                      </p>
                    </div>
                  </div>

                  {submitState.result.mode !== 'api' && (
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={submitState.result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-whatsapp text-on-whatsapp border-2 border-outline px-4 py-2 font-label text-label-sm shadow-brutal-sm hover:bg-whatsapp-hover transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Open WhatsApp Enquiry</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </AnimatedSection>
      </div>
    </section>
  );
}
