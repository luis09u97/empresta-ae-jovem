import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';
import { formatDate, formatTime } from '../utils/formatters.js';

export class HistoryView {
  render({ loans, filters, role, mode, teachers, rooms }) {
    const isLoanMode = mode === 'loans';
    return `
      <div class="page-header"><div><p class="eyebrow">${isLoanMode ? 'Acompanhamento' : 'Registro de movimentações'}</p><h2>${isLoanMode ? (role === 'admin' ? 'Empréstimos' : 'Meus empréstimos') : (role === 'admin' ? 'Histórico geral' : 'Meu histórico')}</h2><p>${isLoanMode ? 'Veja equipamentos em uso e empréstimos anteriores.' : 'Consulte retiradas e devoluções registradas.'}</p></div><button class="button button--secondary" type="button" data-action="print-history">${icon('clipboard')}<span>Imprimir lista</span></button></div>
      <section class="filter-bar card" aria-label="Filtros do histórico">
        <div class="filter-bar__search"><label class="visually-hidden" for="history-search">Pesquisar</label>${icon('search')}<input id="history-search" type="search" placeholder="Buscar por sala, equipamento ou professor…" value="${filters.search}"></div>
        ${role === 'teacher' ? `<div class="period-filter" aria-label="Filtrar período"><button type="button" data-period="today" aria-pressed="${filters.period === 'today'}">Hoje</button><button type="button" data-period="week" aria-pressed="${filters.period === 'week'}">Esta semana</button><button type="button" data-period="month" aria-pressed="${filters.period === 'month'}">Este mês</button><button type="button" data-period="all" aria-pressed="${filters.period === 'all'}">Todos</button></div>` : `
          <select class="select filter-select" data-history-filter="teacher" aria-label="Filtrar por professor"><option value="all">Todos os professores</option>${teachers.map((teacher) => `<option value="${teacher.id}" ${filters.teacher === teacher.id ? 'selected' : ''}>${teacher.name}</option>`).join('')}</select>
          <select class="select filter-select" data-history-filter="room" aria-label="Filtrar por sala"><option value="all">Todas as salas</option>${rooms.map((room) => `<option value="${room.id}" ${filters.room === room.id ? 'selected' : ''}>${room.name}</option>`).join('')}</select>`}
        <select class="select filter-select" data-history-filter="status" aria-label="Filtrar por status"><option value="all">Todos os status</option><option value="active" ${filters.status === 'active' ? 'selected' : ''}>Em uso</option><option value="returned" ${filters.status === 'returned' ? 'selected' : ''}>Devolvidos</option><option value="pending" ${filters.status === 'pending' ? 'selected' : ''}>Pendentes</option></select>
      </section>
      <section class="card data-card">
        <div class="data-card__header"><div><h2>${loans.length} ${loans.length === 1 ? 'registro encontrado' : 'registros encontrados'}</h2><p>Selecione uma linha para ver os equipamentos.</p></div></div>
        <div class="table-scroll"><table class="data-table"><thead><tr>${role === 'admin' ? '<th>Professor da retirada</th>' : ''}<th>Data</th><th>Sala</th><th>Equipamentos</th><th>Retirada</th><th>Devolução</th>${role === 'admin' ? '<th>Devolvido por</th>' : ''}<th>Status</th><th><span class="visually-hidden">Ações</span></th></tr></thead>
          <tbody>${loans.length ? loans.map((loan) => `<tr><td data-label="${role === 'admin' ? 'Professor' : 'Data'}">${role === 'admin' ? `<strong>${loan.teacher.name}</strong><small>${loan.teacher.username}</small></td><td data-label="Data">` : ''}${formatDate(loan.borrowedAt)}</td><td data-label="Sala">${loan.room.name}</td><td data-label="Equipamentos"><strong>${loan.equipmentIds.length}</strong> itens</td><td data-label="Retirada">${formatTime(loan.borrowedAt)}</td><td data-label="Devolução">${formatTime(loan.returnedAt)}</td>${role === 'admin' ? `<td data-label="Devolvido por">${loan.returnedBy?.name ?? '—'}</td>` : ''}<td data-label="Status">${Badge(loan.status)}</td><td><button class="icon-button" type="button" data-view-loan="${loan.id}" aria-label="Ver detalhes de ${loan.number}">${icon('chevronRight')}</button></td></tr>`).join('') : `<tr><td colspan="9"><div class="table-empty">${icon('search')}<strong>Nenhum registro encontrado</strong><span>Altere os filtros para ampliar a busca.</span></div></td></tr>`}</tbody>
        </table></div>
      </section>`;
  }
}
