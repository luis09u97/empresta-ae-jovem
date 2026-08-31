import { DashboardView } from '../views/DashboardView.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';
import { AdminDashboardView } from '../views/AdminDashboardView.js';

export class DashboardController {
  constructor({ state, loanService, roomService, maintenanceService, equipmentService, teacherService }) {
    Object.assign(this, { state, loanService, roomService, maintenanceService, equipmentService, teacherService });
    this.view = new DashboardView();
    this.adminView = new AdminDashboardView();
  }

  render() {
    if (this.state.currentUser.role === 'admin') return this.renderAdmin();
    return this.view.render({
      user: this.state.currentUser,
      dashboard: this.loanService.getDashboard(this.state.currentUser.id),
      problemCount: this.maintenanceService.listForReporter(this.state.currentUser.id).filter((item) => item.status === 'open').length,
    });
  }

  renderAdmin() {
    const equipment = this.equipmentService.list();
    const loans = this.loanService.list();
    const activeLoans = loans.filter((loan) => ['active', 'pending'].includes(loan.status));
    const metrics = {
      total: equipment.length,
      notebooks: equipment.filter((item) => item.type === 'Notebook').length,
      tablets: equipment.filter((item) => item.type === 'Tablet').length,
      available: equipment.filter((item) => item.status === 'available').length,
      inUse: equipment.filter((item) => item.status === 'in-use').length,
      openMaintenance: this.maintenanceService.list().filter((item) => item.status === 'open').length,
      activeLoans: activeLoans.length,
      pendingReturns: activeLoans.reduce((sum, loan) => sum + loan.pendingCount, 0),
      blockedTeachers: this.teacherService.list().filter((item) => item.status === 'blocked').length,
    };
    const today = new Date();
    const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const dailyLoans = Array.from({ length: 7 }, (_, offset) => {
      const date = new Date(today); date.setDate(today.getDate() - (6 - offset));
      const key = date.toISOString().slice(0, 10);
      return { label: weekdays[date.getDay()], count: loans.filter((loan) => loan.borrowedAt.slice(0, 10) === key).length };
    });
    const latestLoans = loans.sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt)).slice(0, 5).map((loan) => this.loanService.enrich(loan));
    return this.adminView.render({ user: this.state.currentUser, metrics, dailyLoans, latestLoans });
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
