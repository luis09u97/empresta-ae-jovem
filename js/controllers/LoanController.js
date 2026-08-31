import { LoanView } from '../views/LoanView.js';
import { Modal } from '../components/Modal.js';
import { ConfirmDialog } from '../components/ConfirmDialog.js';
import { Toast } from '../components/Toast.js';
import { QRScanner } from '../components/QRScanner.js';

export class LoanController {
  constructor({ state, loanService, roomService, equipmentService }) {
    Object.assign(this, { state, loanService, roomService, equipmentService });
    this.view = new LoanView();
  }

  getContext() {
    const draft = this.state.loanDraft;
    const blockedLoan = this.loanService.activeForTeacher(this.state.currentUser.id)[0] ?? null;
    return {
      draft,
      user: this.state.currentUser,
      rooms: this.roomService.list().filter((room) => room.status === 'available'),
      availableEquipment: this.equipmentService.list({ status: 'available' }).filter((item) => !draft.equipmentIds.includes(item.id)),
      selectedEquipment: draft.equipmentIds.map((id) => this.equipmentService.getById(id)).filter(Boolean),
      selectedRoom: this.roomService.getById(draft.roomId),
      blockedLoan,
    };
  }

  render() { return this.view.render(this.getContext()); }

  bind(rerender) {
    const context = this.getContext();
    if (context.blockedLoan) {
      document.querySelector('[data-action="go-to-return"]')?.addEventListener('click', () => this.state.navigate('returns', { loan: context.blockedLoan.id }));
      this.showBlockedMessage(context.blockedLoan);
      return;
    }
    document.querySelectorAll('[data-room-id]').forEach((button) => button.addEventListener('click', () => { this.state.loanDraft.roomId = button.dataset.roomId; rerender(); }));
    document.querySelectorAll('[data-equipment-add]').forEach((button) => button.addEventListener('click', () => this.addEquipment(button.dataset.equipmentAdd, rerender)));
    document.querySelectorAll('[data-equipment-remove]').forEach((button) => button.addEventListener('click', () => this.removeEquipment(button.dataset.equipmentRemove, rerender)));
    document.querySelector('[data-action="loan-next"]')?.addEventListener('click', () => { this.state.loanDraft.step += 1; rerender(); });
    document.querySelector('[data-action="loan-back"]')?.addEventListener('click', () => { this.state.loanDraft.step -= 1; rerender(); });
    document.querySelector('[data-action="cancel-loan"]')?.addEventListener('click', () => this.cancel());
    document.querySelector('[data-action="confirm-loan"]')?.addEventListener('click', () => this.confirm(context));
    document.querySelector('#equipment-code-form')?.addEventListener('submit', (event) => this.addByCode(event, rerender));
    if (this.state.loanDraft.step === 2) {
      QRScanner.bind({
        codes: context.availableEquipment.map((item) => item.code),
        onScan: (code) => {
          const item = this.equipmentService.findByCode(code);
          if (item?.isAvailable && !this.state.loanDraft.equipmentIds.includes(item.id)) this.addEquipment(item.id, rerender);
        },
      });
    }
  }

  addByCode(event, rerender) {
    event.preventDefault();
    const input = event.currentTarget.elements.code;
    const message = event.currentTarget.querySelector('#equipment-code-message');
    const item = this.equipmentService.findByCode(input.value);
    if (!item) { message.textContent = 'Equipamento não encontrado.'; input.focus(); return; }
    if (item.status === 'in-use') { message.textContent = 'Este equipamento já está emprestado.'; input.focus(); return; }
    if (item.status === 'maintenance') { message.textContent = 'Este equipamento está indisponível para empréstimo.'; input.focus(); return; }
    if (this.state.loanDraft.equipmentIds.includes(item.id)) { message.textContent = 'Este equipamento já foi adicionado.'; input.focus(); return; }
    this.addEquipment(item.id, rerender);
  }

  addEquipment(id, rerender) {
    this.state.loanDraft.equipmentIds.push(id);
    Toast.show('Equipamento adicionado.');
    rerender();
  }

  removeEquipment(id, rerender) {
    this.state.loanDraft.equipmentIds = this.state.loanDraft.equipmentIds.filter((item) => item !== id);
    Toast.show('Equipamento removido da seleção.', 'info');
    rerender();
  }

  cancel() {
    ConfirmDialog({ title: 'Cancelar empréstimo?', message: 'A sala e os equipamentos selecionados serão descartados.', confirmLabel: 'Sim, cancelar', variant: 'danger', onConfirm: () => { this.state.resetLoanDraft(); this.state.navigate('dashboard'); } });
  }

  confirm(context) {
    Modal.open({
      title: 'Confirmar empréstimo',
      content: `<div class="confirm-message"><span>${context.selectedEquipment.length}</span><p>equipamentos serão emprestados para <strong>${context.selectedRoom.name}</strong> em nome de <strong>${context.user.name}</strong>.</p></div>`,
      confirmLabel: 'Confirmar empréstimo',
      onConfirm: () => {
        try {
          this.loanService.create({ teacherId: context.user.id, roomId: context.selectedRoom.id, equipmentIds: context.selectedEquipment.map((item) => item.id) });
          this.state.resetLoanDraft();
          Toast.show('Empréstimo realizado com sucesso!');
          this.state.navigate('dashboard');
          return true;
        } catch (error) {
          Toast.show(error.message, 'error');
          return false;
        }
      },
    });
  }

  showBlockedMessage(loan) {
    Modal.open({
      title: 'Empréstimo bloqueado',
      content: `<div class="alert alert--danger">Você ainda possui <strong>${loan.pendingCount} equipamentos</strong> que não foram devolvidos.</div>`,
      confirmLabel: 'Realizar devolução',
      cancelLabel: 'Voltar ao início',
      onConfirm: () => { this.state.navigate('returns', { loan: loan.id }); },
      onClose: () => { if (this.state.route === 'new-loan') this.state.navigate('dashboard'); },
    });
  }
}
