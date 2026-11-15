/**
 * Interactions Module (Design V2)
 * Botões com preenchimento "líquido" e leve atração ao cursor,
 * e o explorador de funções da avaliação neuropsicológica.
 */
export function initInteractions() {
  initLiquidButtons();
  initNeuroExplorer();
  initExclusiveQuestions();
}

/**
 * Dúvidas frequentes: abrir uma pergunta fecha a anterior.
 * Navegadores atuais já fazem isso sozinhos pelo atributo name do <details>;
 * este trecho cobre os mais antigos.
 */
function initExclusiveQuestions() {
  if ('name' in HTMLDetailsElement.prototype) return;

  const questions = Array.from(document.querySelectorAll('details.question[name]'));
  questions.forEach((question) => {
    question.addEventListener('toggle', () => {
      if (!question.open) return;
      questions.forEach((other) => {
        if (other !== question && other.getAttribute('name') === question.getAttribute('name')) {
          other.open = false;
        }
      });
    });
  });
}

function initLiquidButtons() {
  // Só faz sentido com mouse; no toque o botão se comporta como um botão comum
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!finePointer) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.btn-liquid').forEach((btn) => {
    const ripple = btn.querySelector('.btn-liquid__ripple');
    const magnetic = btn.hasAttribute('data-magnetic') && !reduceMotion;

    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // O preenchimento nasce de onde o cursor está
      if (ripple) {
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
      }

      if (magnetic) {
        const moveX = ((x - rect.width / 2) / rect.width) * 8;
        const moveY = ((y - rect.height / 2) / rect.height) * 8;
        btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    });

    btn.addEventListener('mouseleave', () => {
      if (magnetic) btn.style.transform = '';
    });
  });
}

function initNeuroExplorer() {
  document.querySelectorAll('[data-neuro]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
    if (tabs.length === 0 || panels.length === 0) return;

    const select = (tab, moveFocus = false) => {
      tabs.forEach((item) => {
        const active = item === tab;
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== tab.getAttribute('aria-controls');
      });
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));

      // Setas, Home e End percorrem as abas (padrão de acessibilidade para tablist)
      tab.addEventListener('keydown', (e) => {
        const last = tabs.length - 1;
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = last;
        if (next === null) return;
        e.preventDefault();
        select(tabs[next], true);
      });
    });

    root.classList.add('is-enhanced');
    select(tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0]);
  });
}
