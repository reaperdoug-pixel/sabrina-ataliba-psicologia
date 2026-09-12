/**
 * Contact Form Module (Formspree Integration)
 * Envio assíncrono via Fetch, proteção honeypot e feedback acessível.
 */
import { Analytics } from '../utils/analytics.js';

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
