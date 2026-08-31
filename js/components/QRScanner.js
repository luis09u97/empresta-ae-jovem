import { icon } from './Icon.js';

export class QRScanner {
  static render() {
    return `
      <section class="qr-scanner" aria-labelledby="qr-scanner-title">
        <div class="qr-scanner__viewport" data-qr-viewport>
          <div class="qr-scanner__grid" aria-hidden="true"></div>
          <span class="qr-corner qr-corner--tl"></span><span class="qr-corner qr-corner--tr"></span><span class="qr-corner qr-corner--bl"></span><span class="qr-corner qr-corner--br"></span>
          <span class="qr-scan-line" aria-hidden="true"></span>
          <div class="qr-scanner__status" data-qr-status role="status">${icon('camera', { size: 30 })}<strong>Câmera pronta para simulação</strong><span>Nenhuma imagem real será capturada.</span></div>
        </div>
        <div class="qr-scanner__content">
          <p class="eyebrow">Leitura rápida</p><h3 id="qr-scanner-title">Escanear QR Code</h3>
          <p>Aponte a câmera para o QR Code. Nesta demonstração, a leitura é simulada com um equipamento disponível.</p>
          <div class="qr-scanner__actions">
            <button class="button button--primary" type="button" data-qr-start>${icon('qr')}<span>Iniciar scanner</span></button>
            <button class="button button--secondary" type="button" data-qr-manual>${icon('edit')}<span>Digitar código</span></button>
          </div>
          <details class="qr-demo-options"><summary>Testar estados da câmera</summary><div><button type="button" data-qr-error="denied">Permissão negada</button><button type="button" data-qr-error="unavailable">Câmera indisponível</button></div></details>
        </div>
      </section>`;
  }

  static bind({ root = document, codes = [], onScan }) {
    const scanner = root.querySelector('.qr-scanner');
    if (!scanner) return;
    const viewport = scanner.querySelector('[data-qr-viewport]');
    const status = scanner.querySelector('[data-qr-status]');
    const start = scanner.querySelector('[data-qr-start]');
    let timers = [];
    const later = (callback, delay) => { const timer = setTimeout(callback, delay); timers.push(timer); };
    const setState = (state, title, message, iconName = 'camera') => {
      viewport.dataset.state = state;
      status.innerHTML = `${icon(iconName, { size: 30 })}<strong>${title}</strong><span>${message}</span>`;
    };
    const resetTimers = () => { timers.forEach(clearTimeout); timers = []; };

    start.addEventListener('click', () => {
      resetTimers();
      start.disabled = true;
      setState('requesting', 'Solicitando permissão…', 'Aguarde um instante.');
      later(() => setState('active', 'Câmera ativa', 'Aponte para o QR Code do equipamento.'), 650);
      later(() => setState('reading', 'Lendo QR Code…', 'Mantenha o equipamento parado.', 'qr'), 1450);
      later(() => {
        if (!codes.length) {
          setState('unavailable', 'Nenhum equipamento disponível', 'Use a digitação manual ou tente mais tarde.', 'warning');
          start.disabled = false;
          return;
        }
        const code = codes[0];
        setState('success', `${code} identificado`, 'Equipamento adicionado com sucesso.', 'check');
        later(() => { start.disabled = false; onScan(code); }, 650);
      }, 2300);
    });

    scanner.querySelector('[data-qr-manual]').addEventListener('click', () => {
      const input = document.querySelector('#equipment-code');
      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input?.focus({ preventScroll: true });
    });

    scanner.querySelectorAll('[data-qr-error]').forEach((button) => button.addEventListener('click', () => {
      resetTimers();
      start.disabled = false;
      if (button.dataset.qrError === 'denied') setState('denied', 'Permissão negada', 'Você ainda pode digitar o código manualmente.', 'warning');
      else setState('unavailable', 'Câmera indisponível', 'Use a digitação manual para continuar.', 'warning');
    }));
  }
}
