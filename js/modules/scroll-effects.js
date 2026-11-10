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

  // "Sobre mim": trajetória recolhida no celular, sempre aberta em telas largas
  const aboutMore = document.querySelector('.about__more');
  if (aboutMore && window.matchMedia('(min-width: 900px)').matches) {
    aboutMore.open = true;
  }

  // Link do menu acompanha a seção visível (scrollspy)
  const spyLinks = new Map();
  document.querySelectorAll('.header__menu a[href^="#"]').forEach((link) => {
    const section = document.getElementById(link.getAttribute('href').slice(1));
    if (section) spyLinks.set(section, link);
  });

  if ('IntersectionObserver' in window && spyLinks.size > 0) {
    const setActive = (link) => {
      document.querySelectorAll('.header__link.active').forEach((el) => {
        el.classList.remove('active');
        el.removeAttribute('aria-current');
      });
      // Itens do submenu marcam o botão "Serviços"
      const dropdown = link.closest('.header__dropdown');
      const target = dropdown ? dropdown.querySelector('.header__dropdown-toggle') : link;
      target.classList.add('active');
      if (!dropdown) target.setAttribute('aria-current', 'true');
    };

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(spyLinks.get(entry.target));
      });
    }, {
      // Faixa estreita no terço superior da tela decide a seção atual
      rootMargin: '-35% 0px -60% 0px',
      threshold: 0
    });

    spyLinks.forEach((_link, section) => spy.observe(section));
  }

  // Atualização automática do ano de copyright
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
