/**
 * Scroll Effects & Utilities Module
 * IntersectionObserver para animações suaves, header blur e ano corrente.
 */
export function initScrollEffects() {
  // Header scroll blur effect (passive para alta performance)
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }, { passive: true });
  }

  // IntersectionObserver para Fade-in de elementos
  const fadeElements = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    fadeElements.forEach((el) => observer.observe(el));
  } else {
    // Fallback para navegadores antigos
    fadeElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Atualização automática do ano de copyright
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
