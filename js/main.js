/**
 * Main Application Entry Point - Sabrina Ataliba Psicologia
 * Arquitetura resiliente com Error Boundaries para cada módulo.
 */
import { initNavigation } from './modules/navigation.js';
import { initWhatsAppTracking } from './modules/whatsapp-tracking.js';
import { initContactForm } from './modules/contact-form.js';
import { initScrollEffects } from './modules/scroll-effects.js';
import { initInteractions } from './modules/interactions.js';
import { initTransitions } from './modules/transitions.js';

function safeExecute(fnName, fn) {
  try {
    fn();
  } catch (error) {
    console.error(`[App Error Boundary] Failed to execute ${fnName}:`, error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  safeExecute('initNavigation', initNavigation);
  safeExecute('initScrollEffects', initScrollEffects);
  safeExecute('initWhatsAppTracking', initWhatsAppTracking);
  safeExecute('initContactForm', initContactForm);
  safeExecute('initInteractions', initInteractions);
  safeExecute('initTransitions', initTransitions);
});
