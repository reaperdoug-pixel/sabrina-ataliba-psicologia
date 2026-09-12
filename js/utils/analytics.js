/**
 * Analytics Utility - Adapter Pattern
 * Envia eventos para o GA4 se disponível, ou faz log no console em modo desenvolvimento.
 */
export const Analytics = {
  track(eventName, params = {}) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
      } else {
        // Modo fallback / desenvolvimento
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
          console.log(`[Analytics Dev] Event: ${eventName}`, params);
        }
      }
    } catch (err) {
      console.warn('[Analytics Error]', err);
    }
  }
};
