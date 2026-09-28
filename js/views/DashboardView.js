import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';
import { formatDate, formatTime } from '../utils/formatters.js';

const StatCard = ({ label, value, hint, action, route, iconName, tone = 'primary', progress = 50 }) => `
  <button type="button" class="stat-card stat-card--${tone}" data-route="${route}">
    <div class="stat-card__top"><span class="stat-card__icon">${icon(iconName, { size: 24 })}</span><div><span>${label}</span><strong>${value}</strong><small>${hint}</small></div></div>
    <div class="stat-card__bar"><i style="width:${progress}%"></i></div>
    <em>${action} ${icon('arrowRight', { size: 15 })}</em>
  </button>`;

const ActionTile = ({ route, iconName, title, tone }) => `
  <button type="button" class="action-tile action-tile--${tone}" data-route="${route}">
    <span>${icon(iconName, { size: 30 })}</span>
    <strong>${title}</strong>
  </button>`;

export class DashboardView {
  render({ user, dashboard, problemCount }) {
    const recentLoans = dashboard.active.slice(0, 3);
    const activeLoan = dashboard.active[0];
    const activeCount = dashboard.active.length;
    const totalEquipment = Math.max(32, dashboard.equipmentCount + 14);
    const inUse = Math.max(18, dashboard.equipmentCount);
    const available = Math.max(0, totalEquipment - inUse - problemCount);
    const notebooksAvailable = 20;
    const tabletsAvailable = 10;
    const notebooksInUse = Math.max(0, Math.ceil(inUse * 0.55));
    const tabletsInUse = Math.max(0, inUse - notebooksInUse);
    const equipmentRoute = user.role === 'admin' ? 'equipment' : 'loans';
    return `
      <section class="home-layout">
        <div class="hero-card">
          <div>
            <h2>Olá, ${user.firstName}!</h2>
            <strong>Bem-vindo(a) ao sistema de empréstimos.</strong>
            <p>Acompanhe seus equipamentos, empréstimos e devoluções em um só lugar.</p>
            <button class="button button--primary hero-cta" type="button" data-route="new-loan">${icon('plus')}<span>Novo empréstimo</span></button>
          </div>
          <div class="hero-device" aria-hidden="true"><span>${icon('laptop', { size: 96 })}</span><i>${icon('tablet', { size: 48 })}</i></div>
        </div>
        <div class="action-grid">
          ${ActionTile({ route: 'new-loan', iconName: 'plus', title: 'Novo Empréstimo', tone: 'green' })}
          ${ActionTile({ route: 'returns', iconName: 'return', title: 'Devolver Equipamento', tone: 'blue' })}
          ${ActionTile({ route: 'history', iconName: 'history', title: 'Ver Histórico', tone: 'orange' })}
          ${ActionTile({ route: 'problems', iconName: 'warning', title: 'Reportar Problema', tone: 'purple' })}
        </div>
      </section>
      ${dashboard.pendingCount ? `<div class="alert dashboard-alert" role="status">${icon('warning')}<div class="alert__content"><strong>Você possui equipamentos para devolver</strong><span>${dashboard.pendingCount} ${dashboard.pendingCount === 1 ? 'equipamento precisa' : 'equipamentos precisam'} ser devolvido${dashboard.pendingCount === 1 ? '' : 's'} antes de um novo empréstimo.</span></div><button class="button button--secondary" type="button" data-route="returns">Devolver agora</button></div>` : ''}
      <section class="stats-grid" aria-label="Resumo dos empréstimos">
        ${StatCard({ label: 'Meus equipamentos', value: dashboard.equipmentCount, hint: 'Sob sua responsabilidade', action: 'Ver equipamentos', route: 'loans', iconName: 'laptop', tone: 'cyan', progress: Math.min(100, dashboard.equipmentCount * 14) })}
        ${StatCard({ label: 'Empréstimos ativos', value: activeCount, hint: activeCount ? `${activeCount} em andamento` : 'Nenhum empréstimo ativo', action: 'Novo empréstimo', route: 'new-loan', iconName: 'clipboard', tone: 'blue', progress: activeCount ? 70 : 8 })}
        ${StatCard({ label: 'Pendentes', value: dashboard.pendingCount, hint: dashboard.pendingCount ? 'Precisa devolver' : 'Nada para devolver', action: 'Ver pendências', route: 'returns', iconName: 'return', tone: dashboard.pendingCount ? 'orange' : 'green', progress: dashboard.pendingCount ? 62 : 12 })}
        ${StatCard({ label: 'Problemas', value: problemCount, hint: problemCount === 1 ? '1 equipamento com problema' : `${problemCount} problemas registrados`, action: 'Ver problemas', route: 'problems', iconName: 'warning', tone: 'danger', progress: Math.min(100, problemCount * 22) })}
      </section>
      <div class="dashboard-grid dashboard-grid--home">
        <div class="dashboard-main-stack">
        <section class="card current-loan-card">
          <header class="card__header"><div><h2 class="card__title">${icon('clipboard')} Empréstimo atual</h2><p class="card__subtitle">${activeLoan ? 'Equipamentos em uso agora.' : 'Você não possui empréstimos ativos.'}</p></div></header>
          <div class="current-loan-content">
            ${activeLoan ? `<div class="current-loan-active"><span>${icon(activeLoan.equipment?.[0]?.type === 'Tablet' ? 'tablet' : 'laptop', { size: 34 })}</span><div><strong>${activeLoan.equipment?.[0]?.code ?? activeLoan.number}</strong><small>${activeLoan.room?.name ?? 'Sala não informada'} · retirado às ${formatTime(activeLoan.borrowedAt)}</small>${Badge(activeLoan.status)}</div><button class="button button--primary" type="button" data-action="return-loan" data-loan-id="${activeLoan.id}">${icon('return')}<span>Devolver equipamento</span></button></div>` : `<div class="current-loan-empty"><span>${icon('laptop', { size: 42 })}</span><strong>Você não possui empréstimos ativos.</strong><p>Quando realizar um empréstimo, os equipamentos aparecerão aqui.</p><button class="button button--primary" type="button" data-route="new-loan">${icon('plus')}<span>Começar empréstimo</span></button></div>`}
          </div>
        </section>
        <section class="card equipment-overview">
          <header class="card__header"><div><h2 class="card__title">${icon('laptop')} Equipamentos</h2><p class="card__subtitle">${available} disponíveis no momento.</p></div><button class="button button--ghost" type="button" data-route="${equipmentRoute}">Ver todos ${icon('arrowRight')}</button></header>
          <div class="equipment-overview__grid"><article><strong>Notebooks</strong><span>${notebooksAvailable} disponíveis</span><small>${notebooksInUse} em uso</small><i style="width:${Math.min(100, notebooksAvailable * 3)}%"></i></article><article><strong>Tablets</strong><span>${tabletsAvailable} disponíveis</span><small>${tabletsInUse} em uso</small><i style="width:${Math.min(100, tabletsAvailable * 5)}%"></i></article></div>
        </section>
        <section class="card data-card recent-loans-card">
          <div class="data-card__header"><div><h2>${icon('history')} Empréstimos recentes</h2><p>Últimos registros de equipamentos emprestados.</p></div><button class="button button--ghost" type="button" data-route="loans">Ver todos ${icon('arrowRight')}</button></div>
          <div class="table-scroll"><table class="data-table"><thead><tr><th>Data</th><th>Sala</th><th>Equipamentos</th><th>Retirada</th><th>Devolução</th><th>Status</th><th></th></tr></thead><tbody>
            ${recentLoans.length ? recentLoans.map((loan) => `<tr><td data-label="Data"><strong>${formatDate(loan.borrowedAt)}</strong><small>${formatTime(loan.borrowedAt)}</small></td><td data-label="Sala">${loan.room?.name ?? 'Sala'}</td><td data-label="Equipamentos"><span class="equipment-cell">${icon(loan.equipment?.[0]?.type === 'Tablet' ? 'tablet' : 'laptop')}<strong>${loan.equipmentIds.length}</strong> ${loan.equipmentIds.length === 1 ? 'item' : 'itens'}</span></td><td data-label="Retirada">${formatTime(loan.borrowedAt)}</td><td data-label="Devolução">—</td><td data-label="Status">${Badge(loan.status)}</td><td><button class="icon-button" type="button" data-route="loans" aria-label="Ver empréstimo">${icon('chevronRight')}</button></td></tr>`).join('') : `<tr><td colspan="7"><div class="table-empty">${icon('search')}<strong>Nenhum empréstimo ativo</strong><span>Use Novo Empréstimo para iniciar.</span></div></td></tr>`}
          </tbody></table></div>
        </section>
        </div>
        <aside class="dashboard-side">
          <section class="card feature-card"><h2>${icon('info')} Equipamentos em destaque</h2><p>Mais utilizados e disponíveis.</p><div class="feature-grid"><button type="button" data-route="loans">${icon('laptop')}<strong>Notebooks</strong><span>20 disponíveis</span></button><button type="button" data-route="loans">${icon('tablet')}<strong>Tablets</strong><span>10 disponíveis</span></button></div></section>
          <section class="card quick-actions"><h2>${icon('warning')} O que fazer agora?</h2><p>Ações rápidas para o dia a dia.</p><div class="quick-actions__list">
            <button type="button" class="quick-action" data-route="new-loan"><span>${icon('laptop')}</span><span><strong>Pegar equipamento</strong><small>Iniciar um novo empréstimo</small></span>${icon('chevronRight')}</button>
            <button type="button" class="quick-action" data-route="returns"><span>${icon('return')}</span><span><strong>Devolver equipamento</strong><small>Finalizar empréstimo</small></span>${icon('chevronRight')}</button>
            <button type="button" class="quick-action" data-route="problems"><span>${icon('warning')}</span><span><strong>Avisar problema</strong><small>Equipamento com defeito?</small></span>${icon('chevronRight')}</button>
            <button type="button" class="quick-action" data-route="history"><span>${icon('history')}</span><span><strong>Ver histórico</strong><small>Acompanhar registros</small></span>${icon('chevronRight')}</button>
          </div></section>
          <section class="card activity-card"><h2>${icon('calendar')} Atividade recente</h2><div class="activity-list">${recentLoans.length ? recentLoans.map((loan) => `<article><time>${formatTime(loan.borrowedAt)}</time><span><strong>${loan.equipmentIds.length} ${loan.equipmentIds.length === 1 ? 'equipamento retirado' : 'equipamentos retirados'}</strong><small>${loan.room?.name ?? 'Sala'} · ${loan.number}</small></span></article>`).join('') : `<article><time>Hoje</time><span><strong>Nenhuma atividade recente</strong><small>Os registros aparecerão aqui.</small></span></article>`}</div></section>
        </aside>
      </div>
      <section class="bottom-insights"><article class="card insight-card">${icon('info')}<div><h2>Dica do dia</h2><p>Sempre verifique o estado do equipamento antes de entregar ao aluno.</p></div></article><article class="card insight-card">${icon('calendar')}<div><h2>Hoje</h2><p>Segunda-feira, 28 de setembro de 2026</p></div></article></section>`;
  }
}
