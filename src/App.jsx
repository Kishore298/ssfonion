import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { BookingSection } from './components/sections/BookingSection';
import { Hero } from './components/sections/Hero';
import { PartnershipModels } from './components/sections/PartnershipModels';
import { TrustStrip } from './components/sections/TrustStrip';
import { WhySSF } from './components/sections/WhySSF';
import { ZoneNetwork } from './components/sections/ZoneNetwork';
import { WhatsAppIcon } from './components/ui/WhatsAppIcon';
import { BUSINESS_CONTACT } from './data/navigation';
import { ZONE_BY_FORM_VALUE, ZONE_BY_ID } from './data/zones';
import { useActiveSection } from './hooks/useActiveSection';

const TRACKED_SECTIONS = ['hero', 'about', 'zones', 'models', 'why-ssf', 'lead-form'];

export default function App() {
  const [activeZoneId, setActiveZoneId] = useState('chennai');
  const [selectedLoadQuantity, setSelectedLoadQuantity] = useState(
    '10–15 Tons (Co-Buying Partner)'
  );

  const activeSectionId = useActiveSection(TRACKED_SECTIONS);
  const activeZone = ZONE_BY_ID[activeZoneId] || ZONE_BY_ID.chennai;

  const handleSelectZone = (zone) => {
    if (zone?.id) {
      setActiveZoneId(zone.id);
    }
  };

  const handleZoneFormChange = (zoneFormVal) => {
    const matched = ZONE_BY_FORM_VALUE[zoneFormVal];
    if (matched) {
      setActiveZoneId(matched.id);
    }
  };

  const floatingWhatsappHref = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hello SSF Onion Team, I want to enquire about ${selectedLoadQuantity} in ${activeZone.name}.`
  )}`;

  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <Helmet>
          <html lang="en" />
          <title>
            SSF Onion — Direct Wholesale Onion Supply &amp; 5-Zone Booking Network in Tamil Nadu
          </title>
          <meta
            name="description"
            content="Start or scale your wholesale onion business in Tamil Nadu since 1992. Direct Nashik & multi-state onion sourcing from 2–3 tons up to 30-ton truckloads across 5 Tamil Nadu booking zones."
          />
          <meta
            property="og:title"
            content="SSF Onion — Direct Wholesale Onion Supply & 5-Zone Booking Network in Tamil Nadu"
          />
          <meta
            property="og:description"
            content="Direct from Nashik & key growing states to your local Tamil Nadu market. Book 2–3 ton starter loads, 15-ton co-buying loads, or 30-ton full truckloads."
          />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>

        <div className="min-h-screen flex flex-col">
          <Navbar activeSectionId={activeSectionId} />

          <main className="flex-1">
            <Hero />
            <TrustStrip />
            <About />
            <ZoneNetwork
              activeZoneId={activeZoneId}
              onSelectZone={handleSelectZone}
            />
            <PartnershipModels
              onSelectPartnership={(quantityVal) =>
                setSelectedLoadQuantity(quantityVal)
              }
            />
            <WhySSF />
            <BookingSection
              selectedZoneValue={activeZone.formValue}
              selectedLoadQuantity={selectedLoadQuantity}
              onZoneFormChange={handleZoneFormChange}
              onLoadQuantityChange={(quantityVal) =>
                setSelectedLoadQuantity(quantityVal)
              }
            />
          </main>

          <Footer />

          {/* Floating WhatsApp Quick Contact */}
          <a
            href={floatingWhatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with SSF Onion on WhatsApp"
            title="Chat with SSF Onion on WhatsApp"
            className="fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-whatsapp text-on-whatsapp border-2 border-outline shadow-brutal hover:-translate-y-1 hover:bg-whatsapp-hover active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface"
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
        </div>
      </MotionConfig>
    </HelmetProvider>
  );
}
