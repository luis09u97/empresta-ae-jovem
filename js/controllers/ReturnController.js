import { ReturnView } from '../views/ReturnView.js';
import { QRScanner } from '../components/QRScanner.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';

export class ReturnController {
  constructor({ state, loanService, equipmentService, teacherService }) {
    Object.assign(this, { state, loanService, equipmentService, teacherService });
    this.view = new ReturnView();
  }

  getContext() {
    const currentUser = this.state.currentUser;
    const ownerId = this.state.returnDraft.ownerId ?? currentUser.id;
    const loans = (currentUser.role === 'admin' ? this.loanService.list().filter((loan) => ['active', 'pending'].includes(loan.status)) : this.loanService.activeForTeacher(ownerId)).map((loan) => this.loanService.enrich(loan));
    const activeLoan = this.state.returnDraft.loanId ? this.loanService.enrich(this.loanService.getById(this.state.returnDraft.loanId)) : null;
    return { loans, activeLoan, draft: this.state.returnDraft, currentUser, teachers: this.teacherService.list(), ownerId };
  }

  render() {
    if (this.state.routeParams.loan && !this.state.returnDraft.loanId) this.state.returnDraft.loanId = this.state.routeParams.loan;
    return this.view.render(this.getContext());
  }

  bind(rerender) {
    const context = this.getContext();
    document.querySelectorAll('[data-start-return]').forEach((button) => button.addEventListener('click', () => {
      this.state.returnDraft = { loanId: button.dataset.startReturn, equipmentIds: [], returnedById: this.state.currentUser.id, ownerId: context.ownerId };
      rerender();
    }));
    document.querySelector('#loan-owner')?.addEventListener('change', (event) => { this.state.returnDraft.ownerId = event.target.value; rerender(); });
    document.querySelector('[data-action="cancel-return"]')?.addEventListener('click', () => { this.state.resetReturnDraft(); this.state.navigate('returns'); });
    document.querySelector('#return-code-form')?.addEventListener('submit', (event) => this.addByCode(event, context.activeLoan, rerender));
    document.querySelector('[data-action="confirm-return"]')?.addEventListener('click', () => this.confirm(context.activeLoan));
    if (context.activeLoan) {
      const identified = new Set([...context.activeLoan.returnedEquipmentIds, ...this.state.returnDraft.equipmentIds]);
      const codes = context.activeLoan.equipment.filter((item) => !identified.has(item.id)).map((item) => item.code);
      QRScanner.bind({ codes, onScan: (code) => this.addCode(code, context.activeLoan, rerender) });
    }
  }

  addByCode(event, loan, rerender) {
    event.preventDefault();
    const input = event.currentTarget.elements.code;
    const message = event.currentTarget.querySelector('#return-code-message');
    const error = this.addCode(input.value, loan, rerender, false);
    if (error) { message.textContent = error; input.focus(); }
  }

  addCode(code, loan, rerender, notify = true) {
    const equipment = this.equipmentService.findByCode(code);
    if (!equipment) return 'Equipamento não encontrado.';
    if (!loan.equipmentIds.includes(equipment.id)) return 'Este equipamento não pertence a este empréstimo.';
    if (loan.returnedEquipmentIds.includes(equipment.id) || this.state.returnDraft.equipmentIds.includes(equipment.id)) return 'Este equipamento já foi identificado.';
    this.state.returnDraft.equipmentIds.push(equipment.id);
    if (notify) Toast.show(`${equipment.code} identificado.`);
    rerender();
    return '';
  }

  confirm(loan) {
    Modal.open({
      title: 'Confirmar devolução',
      content: `<div class="confirm-message"><span>${loan.equipmentIds.length}</span><p>equipamentos serão devolvidos por <strong>${this.state.currentUser.name}</strong>. Esta ação ficará registrada no histórico.</p></div>`,
      confirmLabel: 'Confirmar devolução',
      onConfirm: () => {
        this.loanService.completeReturn(loan.id, this.state.currentUser.id, this.state.returnDraft.equipmentIds);
        this.state.resetReturnDraft();
        Toast.show('Devolução registrada com sucesso!');
        this.state.navigate('dashboard');
      },
    });
  }
}
