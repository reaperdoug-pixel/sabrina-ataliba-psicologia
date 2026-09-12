/**
 * Navigation Module
 * Gerencia o menu mobile responsivo, acessibilidade ARIA e fechamento inteligente.
 */
export function initNavigation() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.header__link');

  if (!toggleBtn || !navMenu) return;

  function toggleMenu(forceClose = false) {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    const shouldClose = forceClose ? true : isExpanded;

    if (shouldClose) {
      toggleBtn.classList.remove('is-active');
      navMenu.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Abrir Menu de Navegação');
      document.body.style.overflow = '';
    } else {
      toggleBtn.classList.add('is-active');
      navMenu.classList.add('is-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Fechar Menu de Navegação');
      if (window.innerWidth <= 900) {
        document.body.style.overflow = 'hidden';
      }
    }
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Fechar menu ao clicar em qualquer link de navegação
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleMenu(true);
    });
  });

  // Fechar menu ao pressionar tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      toggleMenu(true);
      toggleBtn.focus();
    }
  });

  // Fechar menu ao clicar fora no mobile
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('is-open') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      toggleMenu(true);
    }
  });

  // Ajustar overflow no redimensionamento
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && navMenu.classList.contains('is-open')) {
      toggleMenu(true);
    }
  });
}
