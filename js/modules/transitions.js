/**
 * Transitions Module (transitions.dev)
 * Liga os estados das transições de css/components/transitions.css:
 * entrada do hero, pílula das abas, FAQ que abre e fecha animado e o
 * submenu "Serviços" no desktop. As durações vêm das variáveis do :root,
 * então ajustar o CSS ajusta o JS junto.
 */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function cssMs(name, fallback) {
  const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
  return Number.isFinite(value) ? value : fallback;
}

export function initTransitions() {
  initTextsReveal();
  initTabsPill();
  initQuestionsAccordion();
  initServicesDropdown();
}

/* ---------- Texts reveal: hero entra em cascata ---------- */
function initTextsReveal() {
  document.querySelectorAll('.t-stagger').forEach((block) => {
    block.classList.remove('is-hiding', 'is-shown');
    void block.offsetHeight;
    block.classList.add('is-shown');
  });
}

/* ---------- Tabs sliding: pílula segue a aba ativa ----------
   As abas trocam de estado em interactions.js; aqui só observamos
   aria-selected. Como as abas quebram linha, a pílula usa X, Y e altura. */
function initTabsPill() {
  document.querySelectorAll('.t-tabs').forEach((bar) => {
    const tabs = Array.from(bar.querySelectorAll('.t-tab'));
    if (tabs.length === 0) return;

    const pill = document.createElement('span');
    pill.className = 't-tabs-pill';
    pill.setAttribute('aria-hidden', 'true');
    bar.prepend(pill);

    const active = () => tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];

    const moveTo = (tab, animate) => {
      const place = () => {
        pill.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
        pill.style.width = `${tab.offsetWidth}px`;
        pill.style.height = `${tab.offsetHeight}px`;
      };
      if (animate) {
        place();
        return;
      }
      const prev = pill.style.transition;
      pill.style.transition = 'none';
      place();
      void pill.offsetWidth;
      pill.style.transition = prev;
    };

    new MutationObserver(() => moveTo(active(), true)).observe(bar, {
      subtree: true,
      attributeFilter: ['aria-selected'],
    });

    moveTo(active(), false);
    // A largura das abas muda quando a fonte da web termina de carregar
    if (document.fonts) document.fonts.ready.then(() => moveTo(active(), false));
    window.addEventListener('resize', () => moveTo(active(), false), { passive: true });
  });
}

/* ---------- Text states swap: texto das abas ----------
   Cada aba tem seu parágrafo; em vez de trocar textContent, o parágrafo
   atual sai (is-exit) e, depois de --text-swap-dur, o próximo aparece
   já embaixo (is-enter-start) e sobe para o lugar. */
export function swapPanel(current, next, panels) {
  if (!next) return;
  const host = next.parentElement;
  const box = next.closest('.t-resize');
  clearTimeout(host._swapTimer);

  const show = () => {
    panels.forEach((panel) => {
      panel.classList.remove('is-exit', 'is-enter-start');
      panel.hidden = panel !== next;
    });
  };

  if (!current || current === next || reduceMotion.matches) {
    show();
    return;
  }

  current.classList.add('is-exit');
  host._swapTimer = setTimeout(() => {
    const from = box ? box.offsetHeight : 0;
    show();
    if (box) resizeTo(box, from);
    next.classList.add('is-enter-start');
    void next.offsetHeight;
    next.classList.remove('is-enter-start');
  }, cssMs('--text-swap-dur', 150));
}

/* ---------- Card resize: altura do cartão acompanha o texto ----------
   height: auto não anima; então fixa a altura antiga, mede a nova e
   deixa o CSS (.t-resize) fazer a interpolação. No fim volta ao auto. */
function resizeTo(box, from) {
  clearTimeout(box._resizeTimer);
  box.style.height = '';
  const to = box.offsetHeight;
  if (Math.abs(to - from) < 1) {
    box.classList.remove('is-resizing');
    return;
  }

  box.classList.add('is-resizing');
  box.style.height = `${from}px`;
  void box.offsetHeight;
  box.style.height = `${to}px`;

  box._resizeTimer = setTimeout(() => {
    box.style.height = '';
    box.classList.remove('is-resizing');
  }, cssMs('--resize-dur', 300));
}

/* ---------- Accordion expand: dúvidas frequentes ----------
   O <details> só fecha depois que o painel recolhe. A regra "uma aberta
   por vez" sai do atributo name (que fecha sem animar) e passa para cá. */
function initQuestionsAccordion() {
  const questions = Array.from(document.querySelectorAll('details.question'));
  if (questions.length === 0) return;

  const collapseMs = () => (reduceMotion.matches ? 0 : cssMs('--acc-collapse', 250));

  const setOpen = (question, open) => {
    clearTimeout(question._accTimer);
    if (open) {
      question.open = true;
      void question.offsetHeight;
      question.dataset.open = 'true';
      questions.forEach((other) => {
        if (other !== question && other.dataset.group === question.dataset.group && other.dataset.open === 'true') {
          setOpen(other, false);
        }
      });
    } else {
      question.dataset.open = 'false';
      question._accTimer = setTimeout(() => {
        question.open = false;
      }, collapseMs());
    }
  };

  questions.forEach((question) => {
    const summary = question.querySelector('summary');
    const answer = question.querySelector('.question__answer');
    if (!summary || !answer) return;

    const panel = document.createElement('div');
    panel.className = 't-acc-panel';
    const inner = document.createElement('div');
    inner.className = 't-acc-panel-inner';
    answer.replaceWith(panel);
    inner.append(answer);
    panel.append(inner);

    question.dataset.group = question.getAttribute('name') || '';
    question.removeAttribute('name');
    question.classList.add('t-acc');
    question.dataset.open = String(question.open);

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      setOpen(question, question.dataset.open !== 'true');
    });

    // Aberto por fora (busca na página, link com âncora): acompanha
    question.addEventListener('toggle', () => {
      if (question.open && question.dataset.open !== 'true') setOpen(question, true);
    });
  });
}

/* ---------- Menu dropdown: submenu "Serviços" no desktop ----------
   Sem JS, o CSS da V2 continua abrindo no hover/foco. */
function initServicesDropdown() {
  const desktop = window.matchMedia('(min-width: 901px)');

  document.querySelectorAll('.header__dropdown').forEach((item) => {
    const menu = item.querySelector('.header__submenu');
    if (!menu) return;
    let closeTimer;

    const open = () => {
      if (!desktop.matches) return;
      clearTimeout(closeTimer);
      menu.classList.remove('is-closing');
      menu.classList.add('is-open');
      item.classList.add('is-submenu-open');
    };

    const close = () => {
      if (!menu.classList.contains('is-open')) return;
      menu.classList.remove('is-open');
      menu.classList.add('is-closing');
      item.classList.remove('is-submenu-open');
      closeTimer = setTimeout(() => menu.classList.remove('is-closing'), cssMs('--dropdown-close-dur', 150));
    };

    const sync = () => {
      menu.classList.toggle('t-dropdown', desktop.matches);
      menu.dataset.origin = 'top-left';
      if (!desktop.matches) {
        menu.classList.remove('is-open', 'is-closing');
        item.classList.remove('is-submenu-open');
      }
    };

    sync();
    desktop.addEventListener('change', sync);

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', () => {
      if (!item.contains(document.activeElement)) close();
    });
    item.addEventListener('focusin', open);
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget) && !item.matches(':hover')) close();
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
    // Clique com o mouse leva à seção e tira o foco (navigation.js)
    item.addEventListener('click', (e) => {
      if (e.detail > 0 && e.target.closest('a')) close();
    });
  });
}
