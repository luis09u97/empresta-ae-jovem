import { RoomView } from '../views/RoomView.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';

export class RoomController {
  constructor({ roomService, loanService }) { Object.assign(this, { roomService, loanService }); this.view = new RoomView(); }
  getRooms() {
    const activeLoans = this.loanService.list().filter((loan) => ['active', 'pending'].includes(loan.status));
    return this.roomService.list().map((room) => ({ ...room, activeLoans: activeLoans.filter((loan) => loan.roomId === room.id).length }));
  }
  render() { return this.view.render({ rooms: this.getRooms() }); }
  bind(rerender) {
    document.querySelector('[data-action="add-room"]')?.addEventListener('click', () => this.openForm(null, rerender));
    document.querySelectorAll('[data-edit-room]').forEach((button) => button.addEventListener('click', () => this.openForm(button.dataset.editRoom, rerender)));
  }
  openForm(id, rerender) {
    const room = id ? this.roomService.getById(id) : null;
    Modal.open({ title: room ? `Editar ${room.name}` : 'Cadastrar sala', confirmLabel: room ? 'Salvar alterações' : 'Cadastrar sala', content: `<form id="room-form" class="form-grid"><div class="field"><label for="room-name">Nome</label><input class="input" id="room-name" name="name" value="${room?.name ?? ''}" placeholder="Sala 301" required></div><div class="field"><label for="room-floor">Localização</label><input class="input" id="room-floor" name="floor" value="${room?.floor ?? ''}" placeholder="3º andar" required></div><div class="field"><label for="room-capacity">Capacidade</label><input class="input" id="room-capacity" name="capacity" type="number" min="1" value="${room?.capacity ?? 30}" required></div><div class="field"><label for="room-status">Status</label><select class="select" id="room-status" name="status"><option value="available" ${room?.status === 'available' ? 'selected' : ''}>Disponível</option><option value="unavailable" ${room?.status === 'unavailable' ? 'selected' : ''}>Indisponível</option></select></div><div class="field form-grid__message"><label for="room-description">Observações</label><textarea class="textarea" id="room-description" name="description" placeholder="Informações úteis sobre a sala">${room?.description ?? ''}</textarea></div></form>`, onConfirm: (modal) => {
      const form = modal.querySelector('#room-form'); if (!form.reportValidity()) return false;
      const data = Object.fromEntries(new FormData(form)); data.capacity = Number(data.capacity);
      if (room) this.roomService.update(room.id, data); else this.roomService.create(data);
      Toast.show(room ? 'Sala atualizada com sucesso.' : 'Sala cadastrada com sucesso.'); rerender(); return true;
    } });
  }
}
