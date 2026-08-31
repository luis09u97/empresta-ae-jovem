import { icon } from '../components/Icon.js';

export class SettingsView {
  render({ settings }) {
    return `
      <div class="page-header"><div><p class="eyebrow">Administração</p><h2>Configurações</h2><p>Preferências locais desta demonstração.</p></div></div>
      <div class="settings-layout">
        <section class="card"><header class="card__header"><div><h2 class="card__title">Identificação da escola</h2><p class="card__subtitle">Essas informações aparecem apenas neste dispositivo.</p></div></header><div class="card__content"><form id="settings-form" class="stack"><div class="field"><label for="school-name">Nome da escola</label><input class="input" id="school-name" name="schoolName" value="${settings.schoolName}" required></div><div class="field"><label for="reminder-time">Horário do lembrete de devolução</label><input class="input" id="reminder-time" name="returnReminderTime" type="time" value="${settings.returnReminderTime}" required><p class="field__hint">O lembrete é apenas visual nesta versão sem backend.</p></div><div><button class="button button--primary" type="submit">${icon('check')}<span>Salvar configurações</span></button></div></form></div></section>
        <aside class="stack"><section class="card"><header class="card__header"><div><h2 class="card__title">Dados da demonstração</h2><p class="card__subtitle">Informações salvas no navegador.</p></div></header><div class="card__content settings-actions"><button class="button button--secondary button--block" type="button" data-action="export-data">${icon('clipboard')}<span>Exportar cópia dos dados</span></button><button class="button button--ghost button--block text-danger" type="button" data-action="reset-data">${icon('refresh')}<span>Restaurar dados iniciais</span></button></div></section><div class="alert alert--info">${icon('info')}<div class="alert__content"><strong>Versão de demonstração</strong><span>Os dados ficam somente neste navegador. Uma futura API permitirá uso compartilhado pela escola.</span></div></div></aside>
      </div>`;
  }
}
