import { AnimatedSection } from './AnimatedSection';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  darkText = true,
  className = '',
}) {
  const alignClasses =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  const titleColor = darkText ? 'text-on-surface' : 'text-on-secondary';
  const descColor = darkText ? 'text-muted' : 'text-on-secondary/90';

  return (
    <AnimatedSection className={`flex flex-col gap-2.5 sm:gap-3.5 max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full bg-secondary text-on-secondary border-2 border-outline px-3 sm:px-3.5 py-0.5 sm:py-1 font-label text-[11px] sm:text-label-sm uppercase tracking-wider shadow-brutal-sm">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-headline text-[25px] leading-[30px] sm:text-headline-lg-mobile lg:text-headline-lg uppercase text-balance ${titleColor}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`font-body text-sm sm:text-body-lg max-w-prose text-pretty leading-relaxed ${descColor}`}>
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
