import { icon } from '../components/Icon.js';
import { LoanCard } from '../components/LoanCard.js';
import { EmptyState } from '../components/EmptyState.js';

const StatCard = ({ label, value, hint, iconName, tone = 'primary' }) => `
  <article class="stat-card stat-card--${tone}">
    <div class="stat-card__top"><span class="stat-card__icon">${icon(iconName, { size: 22 })}</span><span class="stat-card__trend">${hint}</span></div>
    <strong>${value}</strong><span>${label}</span>
  </article>`;

export class DashboardView {
  render({ user, dashboard, problemCount }) {
    const activeLoan = dashboard.active[0];
    return `
      <section class="dashboard-welcome">
        <div><p class="eyebrow">Área do professor</p><h2>Olá, ${user.firstName}. Tudo pronto para sua aula?</h2><p>Veja seus equipamentos e acesse rapidamente as ações mais usadas.</p></div>
        <button class="button button--primary" type="button" data-route="new-loan">${icon('plus')}<span>Novo empréstimo</span></button>
      </section>
      ${dashboard.pendingCount ? `<div class="alert dashboard-alert" role="status">${icon('warning')}<div class="alert__content"><strong>Você possui equipamentos para devolver</strong><span>${dashboard.pendingCount} ${dashboard.pendingCount === 1 ? 'equipamento precisa' : 'equipamentos precisam'} ser devolvido${dashboard.pendingCount === 1 ? '' : 's'} antes de um novo empréstimo.</span></div><button class="button button--secondary" type="button" data-route="returns">Devolver agora</button></div>` : ''}
      <section class="stats-grid" aria-label="Resumo dos empréstimos">
        ${StatCard({ label: 'Meus equipamentos', value: dashboard.equipmentCount, hint: 'Em sua responsabilidade', iconName: 'laptop' })}
        ${StatCard({ label: 'Empréstimos ativos', value: dashboard.active.length, hint: 'Agora', iconName: 'clipboard', tone: 'info' })}
        ${StatCard({ label: 'Pendentes', value: dashboard.pendingCount, hint: 'A devolver', iconName: 'return', tone: dashboard.pendingCount ? 'warning' : 'success' })}
        ${StatCard({ label: 'Problemas', value: problemCount, hint: 'Registrados', iconName: 'maintenance', tone: problemCount ? 'danger' : 'success' })}
      </section>
      <div class="dashboard-grid">
        <section class="card current-loan-card">
          <header class="card__header"><div><p class="eyebrow">Em andamento</p><h2 class="card__title">Empréstimo atual</h2><p class="card__subtitle">Equipamentos que estão sob sua responsabilidade.</p></div>${activeLoan ? `<button class="button button--ghost" type="button" data-route="loans">Ver todos ${icon('chevronRight')}</button>` : ''}</header>
          <div class="card__content">${activeLoan ? LoanCard({ loan: activeLoan }) : EmptyState({ title: 'Você não possui empréstimos ativos', description: 'Quando realizar um empréstimo, ele aparecerá aqui.', actionLabel: 'Novo empréstimo', actionRoute: 'new-loan' })}</div>
        </section>
        <aside class="card quick-actions">
          <header class="card__header"><div><h2 class="card__title">Acesso rápido</h2><p class="card__subtitle">O que você deseja fazer?</p></div></header>
          <div class="card__content quick-actions__list">
            <button type="button" class="quick-action" data-route="new-loan"><span>${icon('plus')}</span><span><strong>Novo empréstimo</strong><small>Retirar notebooks ou tablets</small></span>${icon('chevronRight')}</button>
            <button type="button" class="quick-action" data-route="returns"><span>${icon('return')}</span><span><strong>Devolver</strong><small>Registrar equipamentos devolvidos</small></span>${icon('chevronRight')}</button>
            <button type="button" class="quick-action" data-route="problems"><span>${icon('warning')}</span><span><strong>Informar problema</strong><small>Registrar defeito em um equipamento</small></span>${icon('chevronRight')}</button>
            <button type="button" class="quick-action" data-route="history"><span>${icon('history')}</span><span><strong>Consultar histórico</strong><small>Ver movimentações anteriores</small></span>${icon('chevronRight')}</button>
          </div>
        </aside>
      </div>`;
  }
}
