import { ZONE_BY_ID } from '../../data/zones';
import { TamilNaduMap } from '../map/TamilNaduMap';
import { ZoneSelector } from '../map/ZoneSelector';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';

export function ZoneNetwork({ activeZoneId, onSelectZone }) {
  const activeZone = ZONE_BY_ID[activeZoneId] || ZONE_BY_ID.chennai;

  const handleBookZone = (zone) => {
    onSelectZone(zone);
    const formEl = document.getElementById('lead-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="zones"
      className="bg-secondary border-y-2 border-outline py-10 sm:py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tamil Nadu Distribution Network"
          title="5 Strategic Zones. Faster Delivery Across Tamil Nadu."
          description="We have divided Tamil Nadu into 5 dedicated distribution zones with localized Stock Booking Points so your load arrives closer, fresher, and faster."
          darkText={false}
          className="mb-6 sm:mb-10 lg:mb-12"
        />

        {/* Mobile: Map above selector | Desktop: Selector + Details on left, Map on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
          <AnimatedSection delay={0.05} className="order-1 lg:order-2 lg:col-span-6">
            <TamilNaduMap
              activeZoneId={activeZone.id}
              onSelectZone={onSelectZone}
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="order-2 lg:order-1 lg:col-span-6 min-w-0">
            <ZoneSelector
              activeZone={activeZone}
              onSelectZone={onSelectZone}
              onBookZone={handleBookZone}
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
