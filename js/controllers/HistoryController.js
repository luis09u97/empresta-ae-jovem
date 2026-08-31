import { HistoryView } from '../views/HistoryView.js';
import { Modal } from '../components/Modal.js';
import { Badge } from '../components/Badge.js';
import { formatDateTime } from '../utils/formatters.js';
import { icon } from '../components/Icon.js';

export class HistoryController {
  constructor({ state, loanService, teacherService, roomService }) {
    Object.assign(this, { state, loanService, teacherService, roomService });
    this.view = new HistoryView();
    this.filters = { search: '', period: 'all', teacher: 'all', room: 'all', status: 'all' };
    this.lastRole = null;
  }

  getLoans() {
    const role = this.state.currentUser.role;
    let loans = (role === 'admin' ? this.loanService.list() : this.loanService.historyForTeacher(this.state.currentUser.id)).map((loan) => this.loanService.enrich(loan));
    const { search, period, teacher, room, status } = this.filters;
    if (search) {
      const term = search.toLowerCase();
      loans = loans.filter((loan) => [loan.number, loan.teacher.name, loan.room.name, ...loan.equipment.map((item) => item.code)].some((value) => value.toLowerCase().includes(term)));
    }
    if (teacher !== 'all') loans = loans.filter((loan) => loan.teacherId === teacher);
    if (room !== 'all') loans = loans.filter((loan) => loan.roomId === room);
    if (status !== 'all') loans = loans.filter((loan) => loan.status === status);
    if (period !== 'all') {
      const now = new Date();
      const start = new Date(now);
      if (period === 'today') start.setHours(0, 0, 0, 0);
      if (period === 'week') start.setDate(now.getDate() - 7);
      if (period === 'month') start.setMonth(now.getMonth() - 1);
      loans = loans.filter((loan) => new Date(loan.borrowedAt) >= start);
    }
    return loans.sort((a, b) => new Date(b.borrowedAt) - new Date(a.borrowedAt));
  }

  render() {
    if (this.lastRole !== this.state.currentUser.role) {
      this.filters = { search: '', period: 'all', teacher: 'all', room: 'all', status: 'all' };
      this.lastRole = this.state.currentUser.role;
    }
    if (this.state.currentUser.role === 'admin' && this.state.routeParams.teacher) {
      this.filters.teacher = this.state.routeParams.teacher;
      delete this.state.routeParams.teacher;
    }
    return this.view.render({ loans: this.getLoans(), filters: this.filters, role: this.state.currentUser.role, mode: this.state.route, teachers: this.teacherService.list(), rooms: this.roomService.list() });
  }

  bind(rerender) {
    document.querySelector('#history-search')?.addEventListener('change', (event) => { this.filters.search = event.target.value; rerender(); });
    document.querySelectorAll('[data-period]').forEach((button) => button.addEventListener('click', () => { this.filters.period = button.dataset.period; rerender(); }));
    document.querySelectorAll('[data-history-filter]').forEach((select) => select.addEventListener('change', () => { this.filters[select.dataset.historyFilter] = select.value; rerender(); }));
    document.querySelectorAll('[data-view-loan]').forEach((button) => button.addEventListener('click', () => this.showDetails(button.dataset.viewLoan)));
    document.querySelector('[data-action="print-history"]')?.addEventListener('click', () => window.print());
  }

  showDetails(id) {
    const loan = this.loanService.enrich(this.loanService.getById(id));
    Modal.open({
      title: `Detalhes do empréstimo ${loan.number}`,
      cancelLabel: 'Fechar',
      content: `<div class="stack"><div class="detail-grid"><div><span>Professor da retirada</span><strong>${loan.teacher.name}</strong></div><div><span>Sala</span><strong>${loan.room.name}</strong></div><div><span>Retirada</span><strong>${formatDateTime(loan.borrowedAt)}</strong></div><div><span>Devolução</span><strong>${formatDateTime(loan.returnedAt)}</strong></div><div><span>Devolvido por</span><strong>${loan.returnedBy?.name ?? 'Ainda não devolvido'}</strong></div><div><span>Status</span>${Badge(loan.status)}</div></div><div><h3>Equipamentos</h3><ul role="list" class="detail-equipment-list">${loan.equipment.map((item) => `<li>${icon(item.type === 'Tablet' ? 'tablet' : 'laptop')}<span><strong>${item.code}</strong><small>${item.brand} ${item.model}</small></span></li>`).join('')}</ul></div></div>`,
    });
  }
}
