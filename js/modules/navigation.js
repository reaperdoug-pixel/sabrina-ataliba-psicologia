/**
 * Navigation Module
 * Gerencia o menu mobile responsivo, acessibilidade ARIA e fechamento inteligente.
 */
export function initNavigation() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('a.header__link, .header__sublink, .header__social');
  const dropdownToggles = document.querySelectorAll('.header__dropdown-toggle');

  if (!toggleBtn || !navMenu) return;

  const header = toggleBtn.closest('.header');

  // Submenu "Serviços": abre/fecha no clique (desktop abre também no hover via CSS)
  function closeDropdowns(except) {
    dropdownToggles.forEach((btn) => {
      if (btn !== except) btn.setAttribute('aria-expanded', 'false');
    });
  }

  dropdownToggles.forEach((btn) => {
    // Quando "Serviços" é um link, o clique leva à seção; o submenu abre no
    // hover e no foco pelo teclado (CSS). Tirar o foco após o clique com o
    // mouse evita que o submenu fique aberto sobre a página.
    if (btn.hasAttribute('href')) {
      btn.addEventListener('click', (e) => {
        if (e.detail > 0) btn.blur();
      });
      return;
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = btn.getAttribute('aria-expanded') === 'true';
      closeDropdowns(btn);
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header__dropdown')) closeDropdowns();
  });

  function toggleMenu(forceClose = false) {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    const shouldClose = forceClose ? true : isExpanded;

    // Classe no cabeçalho controla o fundo escurecido atrás do menu
    if (header) header.classList.toggle('is-menu-open', !shouldClose);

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
      closeDropdowns();
    });
  });

  // Fechar menu ao pressionar tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDropdowns();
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
