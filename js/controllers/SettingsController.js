import { SettingsView } from '../views/SettingsView.js';
import { ConfirmDialog } from '../components/ConfirmDialog.js';
import { Toast } from '../components/Toast.js';
import { STORAGE_KEYS } from '../utils/constants.js';

export class SettingsController {
  constructor({ state, storageService }) { Object.assign(this, { state, storageService }); this.view = new SettingsView(); }
  render() { return this.view.render({ settings: this.storageService.read().settings }); }
  bind(rerender) {
    document.querySelector('#settings-form')?.addEventListener('submit', (event) => {
      event.preventDefault(); if (!event.currentTarget.reportValidity()) return;
      const settings = Object.fromEntries(new FormData(event.currentTarget));
      this.storageService.update((database) => Object.assign(database.settings, settings));
      Toast.show('Configurações salvas com sucesso.'); rerender();
    });
    document.querySelector('[data-action="reset-data"]')?.addEventListener('click', () => ConfirmDialog({ title: 'Restaurar dados iniciais?', message: 'Empréstimos, equipamentos e alterações locais voltarão ao estado original da demonstração.', confirmLabel: 'Restaurar dados', variant: 'danger', onConfirm: () => { this.storageService.reset(); window.localStorage.removeItem(STORAGE_KEYS.TUTORIAL); Toast.show('Dados iniciais restaurados.', 'info'); this.state.navigate('dashboard'); } }));
    document.querySelector('[data-action="export-data"]')?.addEventListener('click', () => this.exportData());
  }
  exportData() {
    const blob = new Blob([JSON.stringify(this.storageService.read(), null, 2)], { type: 'application/json' });
    const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `empresta-ae-backup-${new Date().toISOString().slice(0, 10)}.json`; link.click(); URL.revokeObjectURL(link.href);
    Toast.show('Cópia dos dados exportada com sucesso.');
  }
}
