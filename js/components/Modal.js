import { icon } from './Icon.js';

export class Modal {
  static open({ title, content, confirmLabel = '', cancelLabel = 'Cancelar', variant = 'default', onConfirm = null, onClose = null }) {
    const root = document.querySelector('#modal-root');
    const previousFocus = document.activeElement;
    const wrapper = document.createElement('div');
    wrapper.className = 'modal-layer';
    wrapper.innerHTML = `
      <div class="modal-backdrop" data-modal-close></div>
      <section class="modal modal--${variant}" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header class="modal__header">
          <h2 id="modal-title">${title}</h2>
          <button class="icon-button" type="button" data-modal-close aria-label="Fechar">${icon('close')}</button>
        </header>
        <div class="modal__content">${content}</div>
        ${(confirmLabel || cancelLabel) ? `<footer class="modal__actions">
          ${cancelLabel ? `<button class="button button--secondary" type="button" data-modal-close>${cancelLabel}</button>` : ''}
          ${confirmLabel ? `<button class="button button--${variant === 'danger' ? 'danger' : 'primary'}" type="button" data-modal-confirm>${confirmLabel}</button>` : ''}
        </footer>` : ''}
      </section>`;
    root.replaceChildren(wrapper);
    document.body.classList.add('has-modal');

    const close = () => {
      wrapper.classList.add('modal-layer--leaving');
      document.removeEventListener('keydown', onKeydown);
      setTimeout(() => {
        wrapper.remove();
        document.body.classList.remove('has-modal');
        previousFocus?.focus?.();
        onClose?.();
      }, 160);
    };
    const onKeydown = (event) => {
      if (event.key === 'Escape') close();
      if (event.key === 'Tab') {
        const focusable = [...wrapper.querySelectorAll('button, input, select, textarea, [tabindex]:not([tabindex="-1"])')];
        const first = focusable[0];
        const last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    wrapper.querySelectorAll('[data-modal-close]').forEach((element) => element.addEventListener('click', close));
    wrapper.querySelector('[data-modal-confirm]')?.addEventListener('click', async () => {
      const shouldClose = await onConfirm?.(wrapper);
      if (shouldClose !== false) close();
    });
    document.addEventListener('keydown', onKeydown);
    requestAnimationFrame(() => wrapper.querySelector('button, input, select, textarea')?.focus());
    return { close, element: wrapper };
  }
}
