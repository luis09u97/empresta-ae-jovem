import { icon } from './Icon.js';

export class Toast {
  static show(message, type = 'success', duration = 3600) {
    const root = document.querySelector('#toast-root');
    if (!root) return;
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
    const iconName = { success: 'check', warning: 'warning', error: 'close', info: 'info' }[type] ?? 'info';
    toast.innerHTML = `${icon(iconName)}<span>${message}</span><button class="toast__close" aria-label="Fechar aviso">${icon('close', { size: 18 })}</button>`;
    root.append(toast);
    const remove = () => {
      toast.classList.add('toast--leaving');
      setTimeout(() => toast.remove(), 180);
    };
    toast.querySelector('.toast__close').addEventListener('click', remove);
    setTimeout(remove, duration);
  }
}
