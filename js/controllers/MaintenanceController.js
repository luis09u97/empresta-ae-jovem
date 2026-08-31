import { MaintenanceView } from '../views/MaintenanceView.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';

export class MaintenanceController {
  constructor({ state, maintenanceService, equipmentService, teacherService, loanService }) {
    Object.assign(this, { state, maintenanceService, equipmentService, teacherService, loanService });
    this.view = new MaintenanceView(); this.filter = 'all'; this.lastRole = null;
  }
  getRecords() {
    const role = this.state.currentUser.role;
    let records = role === 'admin' ? this.maintenanceService.list() : this.maintenanceService.listForReporter(this.state.currentUser.id);
    if (this.filter !== 'all') records = records.filter((item) => item.status === this.filter);
    return records.map((record) => ({ ...record, equipment: this.equipmentService.getById(record.equipmentId), reporter: this.teacherService.getById(record.reportedById) ?? (record.reportedById === this.state.currentUser.id ? this.state.currentUser : null) })).filter((record) => record.equipment);
  }
  render() {
    if (this.lastRole !== this.state.currentUser.role) { this.filter = 'all'; this.lastRole = this.state.currentUser.role; }
    return this.view.render({ records: this.getRecords(), role: this.state.currentUser.role, filter: this.filter });
  }
  bind(rerender) {
    document.querySelector('[data-action="add-maintenance"]')?.addEventListener('click', () => this.openForm(rerender));
    document.querySelectorAll('[data-maintenance-filter]').forEach((button) => button.addEventListener('click', () => { this.filter = button.dataset.maintenanceFilter; rerender(); }));
    document.querySelectorAll('[data-resolve-maintenance]').forEach((button) => button.addEventListener('click', () => this.resolve(button.dataset.resolveMaintenance, rerender)));
  }
  availableEquipment() {
    if (this.state.currentUser.role === 'admin') return this.equipmentService.list().filter((item) => item.status !== 'maintenance');
    const active = this.loanService.getDashboard(this.state.currentUser.id).active;
    const ids = new Set(active.flatMap((loan) => loan.equipmentIds));
    return this.equipmentService.list().filter((item) => ids.has(item.id) && item.status !== 'maintenance');
  }
  openForm(rerender) {
    const items = this.availableEquipment();
    Modal.open({ title: 'Informar problema', confirmLabel: 'Registrar problema', content: `<form id="maintenance-form" class="stack"><div class="field"><label for="maintenance-equipment">Equipamento</label><select class="select" id="maintenance-equipment" name="equipmentId" required><option value="">Selecione um equipamento</option>${items.map((item) => `<option value="${item.id}">${item.code} · ${item.brand} ${item.model}</option>`).join('')}</select>${items.length ? '' : '<p class="field__hint">Não há equipamentos disponíveis para este registro.</p>'}</div><div class="field"><label for="maintenance-description">O que aconteceu?</label><textarea class="textarea" id="maintenance-description" name="description" placeholder="Ex.: a tela pisca quando o notebook é ligado" required></textarea><p class="field__hint">Use palavras simples. Não é necessário saber o nome técnico do defeito.</p></div></form>`, onConfirm: (modal) => { const form = modal.querySelector('#maintenance-form'); if (!form.reportValidity()) return false; const data = Object.fromEntries(new FormData(form)); this.maintenanceService.create({ ...data, reportedById: this.state.currentUser.id }); Toast.show('Problema registrado. A equipe de manutenção foi avisada.'); rerender(); return true; } });
  }
  resolve(id, rerender) {
    Modal.open({ title: 'Concluir reparo', confirmLabel: 'Marcar como resolvido', content: `<form id="resolution-form"><div class="field"><label for="resolution">Solução aplicada</label><textarea class="textarea" id="resolution" name="resolution" placeholder="Descreva o reparo realizado" required></textarea></div></form>`, onConfirm: (modal) => { const form = modal.querySelector('#resolution-form'); if (!form.reportValidity()) return false; this.maintenanceService.resolve(id, new FormData(form).get('resolution')); Toast.show('Manutenção concluída. Equipamento disponível novamente.'); rerender(); return true; } });
  }
}
