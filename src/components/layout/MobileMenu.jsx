import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_CONTACT, NAV_LINKS } from '../../data/navigation';
import { Button } from '../ui/Button';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export function MobileMenu({ isOpen, onClose, activeSectionId }) {
  const prefersReducedMotion = useReducedMotion();

  const handleNavClick = () => {
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 top-16 sm:top-20 z-30 bg-on-surface/40 backdrop-blur-xs lg:hidden"
            aria-hidden="true"
          />

          <motion.nav
            key="mobile-drawer"
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-16 sm:top-20 left-0 right-0 z-40 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto bg-surface border-b-2 border-outline shadow-brutal-lg lg:hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {NAV_LINKS.map((item) => {
                  const isActive = activeSectionId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={handleNavClick}
                      className={`flex items-center justify-between rounded-md px-4 py-3 font-label text-label-md sm:text-label-lg border-2 transition-colors ${
                        isActive
                          ? 'bg-secondary text-on-secondary border-outline shadow-brutal-sm'
                          : 'bg-surface-container text-on-surface border-outline-subtle hover:border-outline'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-outline-subtle flex flex-col sm:flex-row gap-3">
                <Button
                  href="#lead-form"
                  onClick={handleNavClick}
                  variant="primary"
                  className="w-full sm:flex-1 px-6 py-3.5 text-label-lg"
                >
                  <span>Book Your Load</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>

                <div className="grid grid-cols-2 gap-3 sm:w-auto">
                  <a
                    href={BUSINESS_CONTACT.phoneHref}
                    onClick={handleNavClick}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border-2 border-outline px-4 py-3 font-label text-label-md"
                  >
                    <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                      'Hello SSF Onion Team, please share today’s wholesale onion rates & load booking details.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavClick}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp text-on-whatsapp border-2 border-outline px-4 py-3 font-label text-label-md"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
