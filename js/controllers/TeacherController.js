import { TeacherView } from '../views/TeacherView.js';
import { ConfirmDialog } from '../components/ConfirmDialog.js';
import { Toast } from '../components/Toast.js';

export class TeacherController {
  constructor({ state, teacherService, loanService }) { Object.assign(this, { state, teacherService, loanService }); this.view = new TeacherView(); }
  getTeachers() {
    return this.teacherService.list().map((teacher) => {
      const loans = this.loanService.historyForTeacher(teacher.id);
      return { ...teacher, activeLoans: loans.filter((loan) => ['active', 'pending'].includes(loan.status)).length, lastLoan: loans[0] ?? null };
    });
  }
  render() { return this.view.render({ teachers: this.getTeachers() }); }
  bind(rerender) {
    document.querySelectorAll('[data-teacher-history]').forEach((button) => button.addEventListener('click', () => this.state.navigate('history', { teacher: button.dataset.teacherHistory })));
    document.querySelectorAll('[data-toggle-teacher]').forEach((button) => button.addEventListener('click', () => {
      const nextStatus = button.dataset.nextStatus; const teacher = this.teacherService.getById(button.dataset.toggleTeacher);
      ConfirmDialog({ title: nextStatus === 'blocked' ? `Bloquear ${teacher.name}?` : `Desbloquear ${teacher.name}?`, message: nextStatus === 'blocked' ? 'O professor não poderá realizar novos empréstimos até ser desbloqueado.' : 'O professor voltará a realizar novos empréstimos normalmente.', confirmLabel: nextStatus === 'blocked' ? 'Bloquear professor' : 'Desbloquear professor', variant: nextStatus === 'blocked' ? 'danger' : 'default', onConfirm: () => { this.teacherService.setStatus(teacher.id, nextStatus); Toast.show(nextStatus === 'blocked' ? 'Professor bloqueado.' : 'Professor desbloqueado.'); rerender(); } });
    }));
  }
}
