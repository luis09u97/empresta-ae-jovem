import { Badge } from './Badge.js';
import { icon } from './Icon.js';
import { formatDate, formatTime } from '../utils/formatters.js';

export const LoanCard = ({ loan, showActions = true }) => `
  <article class="loan-card">
    <div class="loan-card__top">
      <div class="loan-card__identifier"><span class="loan-card__icon">${icon('laptop')}</span><span><small>Empréstimo</small><strong>${loan.number}</strong></span></div>
      ${Badge(loan.status)}
    </div>
    <dl class="loan-card__details">
      <div><dt>${icon('users')} Professor</dt><dd>${loan.teacher?.name ?? '—'}</dd></div>
      <div><dt>${icon('room')} Sala</dt><dd>${loan.room?.name ?? '—'}</dd></div>
      <div><dt>${icon('calendar')} Retirada</dt><dd>${formatDate(loan.borrowedAt)} às ${formatTime(loan.borrowedAt)}</dd></div>
      <div><dt>${icon('laptop')} Equipamentos</dt><dd>${loan.equipmentIds.length}</dd></div>
    </dl>
    ${showActions ? `<div class="loan-card__actions">
      <button class="button button--primary" type="button" data-action="return-loan" data-loan-id="${loan.id}">${icon('return')}<span>Devolver equipamentos</span></button>
      <button class="button button--secondary" type="button" data-action="renew-loan" data-loan-id="${loan.id}">${icon('refresh')}<span>Renovar sala</span></button>
    </div>` : ''}
  </article>`;
