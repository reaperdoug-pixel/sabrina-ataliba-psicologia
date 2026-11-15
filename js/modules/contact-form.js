/**
 * Contact Form Module (Formspree Integration)
 * Envio assíncrono via Fetch, proteção honeypot e feedback acessível.
 */
import { Analytics } from '../utils/analytics.js';

const WHATSAPP_NUMBER = '5521977441165';

/**
 * Modo WhatsApp (data-mode="whatsapp" no <form>): nada é enviado a servidor.
 * A mensagem é montada com os campos e a conversa abre em nova aba.
 */
function sendViaWhatsApp(form, statusDiv) {
  const data = new FormData(form);
  const value = (name) => String(data.get(name) || '').trim();

  const text = [
    `Olá Sabrina! Me chamo ${value('nome')}.`,
    `Busco atendimento para: ${value('assunto')}.`,
    value('mensagem'),
    `Meus contatos: ${[value('telefone'), value('email')].filter(Boolean).join(' · ')}`
  ].filter(Boolean).join('\n\n');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener');

  if (statusDiv) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'toque aqui para iniciar';

    const strong = document.createElement('strong');
    strong.textContent = 'Mensagem pronta!';

    statusDiv.className = 'form-status is-success';
    statusDiv.style.display = 'block';
    statusDiv.replaceChildren(
      strong,
      ' Abrindo a conversa no WhatsApp da Sabrina. Se ela não abrir sozinha, ',
      link,
      '.'
    );
  }

  Analytics.track('form_submit', {
    form_name: 'contact_form',
    status: 'whatsapp_opened'
  });
}

export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const statusDiv = document.getElementById('form-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Honeypot anti-spam: se o campo oculto estiver preenchido, é um bot
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== '') {
      console.warn('Bot submission blocked via honeypot.');
      return;
    }

    // Design V2: o formulário monta a mensagem e abre a conversa no WhatsApp
    if (form.dataset.mode === 'whatsapp') {
      sendViaWhatsApp(form, statusDiv);
      return;
    }

    const formData = new FormData(form);
    const originalBtnText = submitBtn.innerHTML;

    // Estado de carregamento
    submitBtn.classList.add('btn--loading');
    submitBtn.disabled = true;
    if (statusDiv) {
      statusDiv.className = 'form-status';
      statusDiv.style.display = 'none';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Sucesso
        form.reset();
        if (statusDiv) {
          statusDiv.className = 'form-status is-success';
          statusDiv.innerHTML = '✓ Mensagem enviada com sucesso! Em breve a Psicóloga Sabrina entrará em contato.';
          statusDiv.style.display = 'block';
        }

        Analytics.track('form_submit', {
          form_name: 'contact_form',
          status: 'success'
        });
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Erro ao enviar mensagem.');
      }
    } catch (error) {
      console.error('[Formspree Error]', error);
      if (statusDiv) {
        statusDiv.className = 'form-status is-error';
        statusDiv.innerHTML = '✕ Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente ou entre em contato direto pelo WhatsApp.';
        statusDiv.style.display = 'block';
      }

      Analytics.track('form_submit', {
        form_name: 'contact_form',
        status: 'error'
      });
    } finally {
      submitBtn.classList.remove('btn--loading');
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }
  });
}
