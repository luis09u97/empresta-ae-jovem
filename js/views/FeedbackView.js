import { icon } from '../components/Icon.js';

const feedbackUrl = 'https://docs.google.com/forms/d/18ux26N3lD6-g_WlRtxKPo3jZrskM1wpPl4GI3BlRbOY/viewform';
const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&data=${encodeURIComponent(feedbackUrl)}`;

export class FeedbackView {
  render() {
    return `
      <section class="feedback-page">
        <article class="card feedback-card">
          <div class="feedback-card__content">
            <span class="feedback-card__icon">${icon('feedback', { size: 34 })}</span>
            <p class="eyebrow">Avaliação do projeto</p>
            <h2>Ajude a melhorar o Empresta Aê</h2>
            <p>Escaneie o QR code ou abra o formulário para registrar sua opinião sobre o sistema.</p>
            <div class="feedback-actions">
              <a class="button button--primary" href="${feedbackUrl}" target="_blank" rel="noopener noreferrer">${icon('arrowRight')}<span>Abrir formulário</span></a>
              <button class="button button--secondary" type="button" data-route="dashboard">${icon('chevronLeft')}<span>Voltar ao início</span></button>
            </div>
          </div>
          <div class="feedback-qr" aria-label="QR code para acessar o formulário de feedback">
            <img src="${qrCodeUrl}" alt="QR code do formulário de feedback do Empresta Aê" loading="lazy">
            <span>${icon('qr')} Aponte a câmera do celular</span>
          </div>
        </article>
      </section>`;
  }
}
