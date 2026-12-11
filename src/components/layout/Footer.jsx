import { Mail, MapPin, Phone, ArrowUpRight, Facebook, Instagram } from 'lucide-react';
import { BUSINESS_CONTACT, NAV_LINKS } from '../../data/navigation';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function Footer() {
  const whatsappRateUrl = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    "Hello SSF Onion Team, please share today's Nashik mandi wholesale onion rates & load dispatch updates."
  )}`;

  return (
    <footer className="bg-surface-footer text-on-footer border-t-4 border-outline pt-12 sm:pt-14 pb-20 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-on-footer/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <a href="#hero" className="inline-flex items-center gap-3.5 w-fit group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary border-2 border-secondary overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src="/assets/ssf-logo.png"
                  alt="SSF Onion Logo"
                  className="w-full h-full object-contain scale-[1.5]"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-headline text-headline-md uppercase text-on-footer tracking-wide">
                  {BUSINESS_CONTACT.brandName}
                </span>
                <span className="font-label text-label-sm text-secondary uppercase tracking-wider mt-0.5">
                  {BUSINESS_CONTACT.routeTagline}
                </span>
              </div>
            </a>

            <p className="font-body text-body-md text-on-footer/85 max-w-prose leading-relaxed">
              SSF Onion — Direct Wholesale Onion Supply Chain &amp; 5-Zone Booking Network in Tamil
              Nadu ({BUSINESS_CONTACT.establishedDisplay}).
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm uppercase text-secondary tracking-wide">
              Explore
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="font-body text-body-sm text-on-footer/85 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#lead-form"
                  className="font-label text-label-md text-secondary hover:underline inline-flex items-center gap-1 pt-1"
                >
                  <span>Book Your Load</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Daily Rate Updates & Social Channels */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm uppercase text-secondary tracking-wide">
              Daily Rate Updates
            </h3>
            <p className="font-body text-body-sm text-on-footer/80 leading-relaxed">
              Get today’s Nashik mandi wholesale onion rates, zonal slot availability, and dispatch
              schedules directly on WhatsApp or follow us.
            </p>
            <div className="flex flex-col items-start gap-3 pt-1">
              <a
                href={whatsappRateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-whatsapp text-on-whatsapp border-2 border-secondary px-4 py-2 font-label text-label-sm hover:bg-whatsapp-hover transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Updates</span>
              </a>

              <div className="flex items-center gap-3">
                <a
                  href={BUSINESS_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow SSF Onion on Instagram"
                  title="SSF Onion on Instagram"
                  style={{
                    background:
                      'linear-gradient(45deg, #F58529 0%, #DD2A7B 50%, #8134AF 82%, #515BD4 100%)',
                  }}
                  className="w-10 h-10 rounded-full text-white border border-white/30 flex items-center justify-center hover:scale-105 transition-transform shadow-sm"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow SSF Onion on Facebook"
                  title="SSF Onion on Facebook"
                  className="w-10 h-10 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white border border-white/30 flex items-center justify-center hover:scale-105 transition-all shadow-sm"
                >
                  <Facebook className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 flex flex-col gap-3.5">
            <h3 className="font-headline text-headline-sm uppercase text-secondary tracking-wide">
              Contact
            </h3>

            <a
              href={BUSINESS_CONTACT.phoneHref}
              className="flex items-center gap-2.5 font-body text-body-sm text-on-footer/90 hover:text-secondary transition-colors w-fit"
            >
              <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>Phone / WhatsApp: {BUSINESS_CONTACT.phoneDisplay}</span>
            </a>

            <a
              href={BUSINESS_CONTACT.emailHref}
              className="flex items-center gap-2.5 font-body text-body-sm text-on-footer/90 hover:text-secondary transition-colors w-fit"
            >
              <Mail className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>Email: {BUSINESS_CONTACT.email}</span>
            </a>

            <div className="flex items-start gap-2.5 font-body text-body-sm text-on-footer/85">
              <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS_CONTACT.headOffice}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-body text-xs text-on-footer/65">
          <p>© {new Date().getFullYear()} SSF Onion. All rights reserved.</p>
          <p>Direct Wholesale Onion Sourcing • Nashik &amp; Key Growing States → Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
