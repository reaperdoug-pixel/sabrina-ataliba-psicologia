/**
 * WhatsApp Tracking Module
 * Rastreia cliques nos botões e links de WhatsApp com metadados de contexto.
 */
import { Analytics } from '../utils/analytics.js';

export function initWhatsAppTracking() {
  const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]');

  whatsappLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const location = link.classList.contains('whatsapp-float')
        ? 'floating_button'
        : link.closest('.header')
        ? 'header_cta'
        : link.closest('.hero, .intro')
        ? 'hero_cta'
        : link.closest('.about, .story')
        ? 'about_cta'
        : link.closest('.cta-section')
        ? 'bottom_cta'
        : 'general_link';

      Analytics.track('whatsapp_click', {
        cta_location: location,
        page_location: window.location.pathname,
        timestamp: new Date().toISOString()
      });
    });
  });
}
