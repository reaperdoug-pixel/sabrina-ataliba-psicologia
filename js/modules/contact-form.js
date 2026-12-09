/**
 * Contact Form Module
 * Monta a mensagem com os campos e abre a conversa no WhatsApp da Sabrina.
 * Nada é enviado a servidor (ver Política de Privacidade).
 */
import { Analytics } from '../utils/analytics.js';

const WHATSAPP_NUMBER = '5521977441165';

/**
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

  form.addEventListener('submit', (e) => {
    // Nunca deixa o navegador enviar o formulário: os dados não saem daqui
    // por envio padrão, só pela conversa que a pessoa confirma no WhatsApp.
    e.preventDefault();

    // Honeypot anti-spam: se o campo oculto estiver preenchido, é um bot
    const honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== '') {
      console.warn('Bot submission blocked via honeypot.');
      return;
    }

    sendViaWhatsApp(form, statusDiv);
  });

  // O botão nasce desabilitado no HTML; só libera depois que o envio acima
  // está ligado. Sem JavaScript, o formulário não consegue ser enviado.
  if (submitBtn) submitBtn.disabled = false;
}
