import { DashboardView } from '../views/DashboardView.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';

export class DashboardController {
  constructor({ state, loanService, roomService, maintenanceService }) {
    Object.assign(this, { state, loanService, roomService, maintenanceService });
    this.view = new DashboardView();
  }

  render() {
    return this.view.render({
      user: this.state.currentUser,
      dashboard: this.loanService.getDashboard(this.state.currentUser.id),
      problemCount: this.maintenanceService.listForReporter(this.state.currentUser.id).filter((item) => item.status === 'open').length,
    });
  }

  bind(rerender) {
    document.querySelectorAll('[data-action="return-loan"]').forEach((button) => button.addEventListener('click', () => this.state.navigate('returns', { loan: button.dataset.loanId })));
    document.querySelectorAll('[data-action="renew-loan"]').forEach((button) => button.addEventListener('click', () => this.openRenewModal(button.dataset.loanId, rerender)));
  }

  openRenewModal(loanId, rerender) {
    const loan = this.loanService.enrich(this.loanService.getById(loanId));
    const options = this.roomService.list().filter((room) => room.id !== loan.roomId).map((room) => `<option value="${room.id}">${room.name}</option>`).join('');
    Modal.open({
      title: 'Renovar empréstimo',
      content: `<div class="stack"><div class="summary-row"><span>Sala atual</span><strong>${loan.room.name}</strong></div><div class="field"><label for="new-room">Nova sala</label><select class="select" id="new-room"><option value="">Selecione uma sala</option>${options}</select><p class="field__error" id="renew-error" role="alert"></p></div></div>`,
      confirmLabel: 'Confirmar renovação',
      onConfirm: (modal) => {
        const roomId = modal.querySelector('#new-room').value;
        if (!roomId) { modal.querySelector('#renew-error').textContent = 'Selecione uma sala antes de continuar.'; return false; }
        this.loanService.renew(loanId, roomId, this.state.currentUser.id);
        Toast.show('Empréstimo renovado com sucesso.');
        rerender();
        return true;
      },
    });
  }
}
