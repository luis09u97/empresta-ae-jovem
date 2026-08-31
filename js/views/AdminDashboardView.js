import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';
import { formatTime } from '../utils/formatters.js';

const AdminStat = ({ label, value, helper, iconName, tone = 'primary', route }) => `<button class="admin-stat admin-stat--${tone}" type="button" data-route="${route}"><span class="admin-stat__icon">${icon(iconName, { size: 22 })}</span><span class="admin-stat__content"><strong>${value}</strong><span>${label}</span><small>${helper}</small></span>${icon('chevronRight')}</button>`;

export class AdminDashboardView {
  render({ user, metrics, dailyLoans, latestLoans }) {
    const max = Math.max(1, ...dailyLoans.map((day) => day.count));
    return `
      <section class="admin-welcome"><div><p class="eyebrow">Painel administrativo</p><h2>Bom dia, ${user.firstName}.</h2><p>A escola está com <strong>${metrics.inUse} equipamentos em uso</strong> e <strong>${metrics.openMaintenance} em manutenção</strong>.</p></div><div class="admin-welcome__date">${icon('calendar')}<span><small>Resumo do sistema</small><strong>Atualizado agora</strong></span></div></section>
      <section class="admin-stats" aria-label="Resumo geral">
        ${AdminStat({ label: 'Total de equipamentos', value: metrics.total, helper: `${metrics.notebooks} notebooks · ${metrics.tablets} tablets`, iconName: 'laptop', route: 'equipment' })}
        ${AdminStat({ label: 'Disponíveis', value: metrics.available, helper: 'Prontos para empréstimo', iconName: 'check', tone: 'success', route: 'equipment' })}
        ${AdminStat({ label: 'Em uso', value: metrics.inUse, helper: `${metrics.activeLoans} empréstimos ativos`, iconName: 'room', tone: 'info', route: 'loans' })}
        ${AdminStat({ label: 'Em manutenção', value: metrics.openMaintenance, helper: 'Precisam de atenção', iconName: 'maintenance', tone: 'warning', route: 'maintenance' })}
      </section>
      <div class="admin-dashboard-grid">
        <section class="card chart-card"><header class="card__header"><div><h2 class="card__title">Empréstimos por dia</h2><p class="card__subtitle">Movimentação dos últimos 7 dias</p></div><button class="button button--ghost" type="button" data-route="history">Ver histórico ${icon('chevronRight')}</button></header><div class="card__content"><div class="bar-chart" role="img" aria-label="Gráfico de empréstimos nos últimos sete dias">${dailyLoans.map((day) => `<div class="bar-chart__item"><span class="bar-chart__value">${day.count}</span><div><i style="height:${Math.max(6, (day.count / max) * 100)}%"></i></div><strong>${day.label}</strong></div>`).join('')}</div></div></section>
        <aside class="card attention-card"><header class="card__header"><div><h2 class="card__title">Precisa de atenção</h2><p class="card__subtitle">Pendências que merecem acompanhamento</p></div></header><div class="card__content attention-list"><button type="button" data-route="returns"><span class="attention-list__icon warning">${icon('return')}</span><span><strong>${metrics.pendingReturns} devoluções pendentes</strong><small>Equipamentos ainda não devolvidos</small></span>${icon('chevronRight')}</button><button type="button" data-route="maintenance"><span class="attention-list__icon danger">${icon('maintenance')}</span><span><strong>${metrics.openMaintenance} ocorrências abertas</strong><small>Aguardando reparo</small></span>${icon('chevronRight')}</button><button type="button" data-route="teachers"><span class="attention-list__icon info">${icon('users')}</span><span><strong>${metrics.blockedTeachers} professor bloqueado</strong><small>Revise a situação do acesso</small></span>${icon('chevronRight')}</button></div></aside>
      </div>
      <section class="card data-card latest-loans"><div class="data-card__header"><div><h2>Últimos empréstimos</h2><p>Movimentações mais recentes da escola.</p></div><button class="button button--secondary" type="button" data-route="loans">Ver todos ${icon('arrowRight')}</button></div><div class="table-scroll"><table class="data-table"><thead><tr><th>Professor</th><th>Sala</th><th>Equipamentos</th><th>Horário</th><th>Status</th></tr></thead><tbody>${latestLoans.map((loan) => `<tr><td><strong>${loan.teacher.name}</strong><small>${loan.number}</small></td><td>${loan.room.name}</td><td>${loan.equipmentIds.length} itens</td><td>${formatTime(loan.borrowedAt)}</td><td>${Badge(loan.status)}</td></tr>`).join('')}</tbody></table></div></section>`;
  }
}
