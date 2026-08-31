import { EquipmentView } from '../views/EquipmentView.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';
import { Badge } from '../components/Badge.js';
import { QRCode } from '../components/QRCode.js';

export class EquipmentController {
  constructor({ equipmentService, roomService }) {
    Object.assign(this, { equipmentService, roomService });
    this.view = new EquipmentView();
    this.filters = { search: '', status: 'all', type: 'all' };
  }

  getItems() {
    const rooms = this.roomService.list();
    return this.equipmentService.list(this.filters).map((item) => ({ ...item, roomName: rooms.find((room) => room.id === item.currentRoomId)?.name }));
  }
  render() { return this.view.render({ equipment: this.getItems(), filters: this.filters }); }
  bind(rerender) {
    document.querySelector('#equipment-search')?.addEventListener('change', (event) => { this.filters.search = event.target.value; rerender(); });
    document.querySelectorAll('[data-equipment-status]').forEach((button) => button.addEventListener('click', () => { this.filters.status = button.dataset.equipmentStatus; rerender(); }));
    document.querySelector('#equipment-type')?.addEventListener('change', (event) => { this.filters.type = event.target.value; rerender(); });
    document.querySelector('[data-action="add-equipment"]')?.addEventListener('click', () => this.openForm(null, rerender));
    document.querySelectorAll('[data-edit-equipment]').forEach((button) => button.addEventListener('click', () => this.openForm(button.dataset.editEquipment, rerender)));
    document.querySelectorAll('[data-view-equipment]').forEach((button) => button.addEventListener('click', () => this.openDetails(button.dataset.viewEquipment)));
  }

  formContent(item = {}) {
    return `<form id="equipment-form" class="form-grid" novalidate>
      <div class="field"><label for="equipment-type-form">Tipo</label><select class="select" id="equipment-type-form" name="type" required><option value="Notebook" ${item.type === 'Notebook' ? 'selected' : ''}>Notebook</option><option value="Tablet" ${item.type === 'Tablet' ? 'selected' : ''}>Tablet</option></select></div>
      <div class="field"><label for="equipment-code-form">Código</label><input class="input" id="equipment-code-form" name="code" value="${item.code ?? ''}" placeholder="NB-013" required></div>
      <div class="field"><label for="equipment-brand">Marca</label><input class="input" id="equipment-brand" name="brand" value="${item.brand ?? ''}" placeholder="Lenovo" required></div>
      <div class="field"><label for="equipment-model">Modelo</label><input class="input" id="equipment-model" name="model" value="${item.model ?? ''}" placeholder="ThinkPad E14" required></div>
      <div class="field"><label for="equipment-asset">Número de patrimônio</label><input class="input" id="equipment-asset" name="assetNumber" value="${item.assetNumber ?? ''}" placeholder="PAT-2026-0021" required></div>
      <div class="field"><label for="equipment-status">Status</label><select class="select" id="equipment-status" name="status"><option value="available" ${item.status === 'available' ? 'selected' : ''}>Disponível</option><option value="in-use" ${item.status === 'in-use' ? 'selected' : ''}>Em uso</option><option value="maintenance" ${item.status === 'maintenance' ? 'selected' : ''}>Manutenção</option></select></div>
      <p class="field__error form-grid__message" id="equipment-form-error" role="alert"></p>
    </form>`;
  }

  openForm(id, rerender) {
    const item = id ? this.equipmentService.getById(id) : null;
    Modal.open({
      title: item ? `Editar ${item.code}` : 'Cadastrar equipamento', content: this.formContent(item ?? {}), confirmLabel: item ? 'Salvar alterações' : 'Cadastrar equipamento',
      onConfirm: (modal) => {
        const form = modal.querySelector('#equipment-form');
        if (!form.reportValidity()) return false;
        const data = Object.fromEntries(new FormData(form));
        try {
          if (item) this.equipmentService.update(item.id, data); else this.equipmentService.create({ ...data, currentRoomId: null, cartId: null, notes: '' });
          Toast.show(item ? 'Equipamento atualizado com sucesso.' : 'Equipamento cadastrado com sucesso.');
          rerender();
          return true;
        } catch (error) { modal.querySelector('#equipment-form-error').textContent = error.message; return false; }
      },
    });
  }

  openDetails(id) {
    const item = this.equipmentService.getById(id);
    const room = this.roomService.getById(item.currentRoomId);
    Modal.open({ title: `Equipamento ${item.code}`, cancelLabel: 'Fechar', content: `<div class="equipment-detail"><div class="equipment-detail__qr">${QRCode(item.code, 'lg')}<small>QR Code simulado</small></div><dl class="detail-grid"><div><span>Tipo</span><strong>${item.type}</strong></div><div><span>Status</span>${Badge(item.status)}</div><div><span>Marca</span><strong>${item.brand}</strong></div><div><span>Modelo</span><strong>${item.model}</strong></div><div><span>Patrimônio</span><strong>${item.assetNumber}</strong></div><div><span>Sala atual</span><strong>${room?.name ?? '—'}</strong></div></dl></div>${item.notes ? `<div class="alert alert--danger">${item.notes}</div>` : ''}` });
  }
}
