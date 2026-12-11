import { BUSINESS_CONTACT } from '../data/navigation';
import { normalizeIndianPhone } from '../lib/validation';

const BOOKING_API_URL = import.meta.env.VITE_BOOKING_API_URL?.trim() || '';
const BOOKING_MODE = import.meta.env.VITE_BOOKING_MODE?.trim() || 'api';
const WHATSAPP_TARGET =
  import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || BUSINESS_CONTACT.whatsappNumber;

export function buildWhatsAppEnquiryUrl(payload) {
  const divider = '────────────────────────';
  const message = [
    '*SSF ONION — WHOLESALE LOAD ENQUIRY*',
    divider,
    `*Name:* ${payload.fullName}`,
    `*Phone:* ${payload.formattedPhone}`,
    `*Zone:* ${payload.zone} Zone`,
    `*Load Qty:* ${payload.loadQuantity}`,
    divider,
    "Please share today's Nashik mandi rates & dispatch slot details.",
  ].join('\n');

  return `https://wa.me/${WHATSAPP_TARGET}?text=${encodeURIComponent(message)}`;
}

export function getBookingIntegrationMode() {
  if (BOOKING_API_URL) return 'api';
  if (BOOKING_MODE === 'whatsapp') return 'whatsapp';
  return 'whatsapp';
}

export async function submitBookingEnquiry(formData) {
  const normalizedPhone = normalizeIndianPhone(formData.phone);
  const formattedPhone = normalizedPhone ? `+91 ${normalizedPhone}` : formData.phone.trim();

  const payload = {
    fullName: formData.fullName.trim(),
    phone: formattedPhone,
    formattedPhone,
    zone: formData.zone,
    loadQuantity: formData.loadQuantity,
    source: 'ssf-onion-web',
    submittedAt: new Date().toISOString(),
  };

  const whatsappUrl = buildWhatsAppEnquiryUrl(payload);
  const mode = getBookingIntegrationMode();

  if (mode === 'api') {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      // text/plain avoids CORS preflight OPTIONS on Google Apps Script Web Apps
      const response = await fetch(BOOKING_API_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        throw new Error(
          errorText || `Booking service responded with status ${response.status}.`
        );
      }

      const data = await response.json().catch(() => ({ ok: true }));
      if (data && data.ok === false) {
        throw new Error(data.error || 'Could not save enquiry to Google Sheets.');
      }

      return {
        ok: true,
        mode: 'api',
        referenceId: data.referenceId || data.id || null,
        whatsappUrl,
        payload,
      };
    } catch (err) {
      if (err.name === 'AbortError') {
        throw new Error('Request timed out. Please try again or reach us on WhatsApp.');
      }
      if (err instanceof TypeError) {
        throw new Error(
          'Unable to reach Google Sheets Web App (check that "Who has access" is set to "Anyone").'
        );
      }
      throw err;
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  return {
    ok: true,
    mode: 'whatsapp',
    popupBlocked: !popup,
    whatsappUrl,
    payload,
  };
}
