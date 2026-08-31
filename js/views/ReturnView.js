import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';
import { QRScanner } from '../components/QRScanner.js';
import { formatTime, formatDate } from '../utils/formatters.js';

export class ReturnView {
  render({ loans, draft, activeLoan, currentUser, teachers, ownerId }) {
    if (activeLoan) return this.renderFlow({ loan: activeLoan, draft, currentUser, teachers });
    return this.renderList({ loans, currentUser, teachers, ownerId });
  }

  renderList({ loans, currentUser, teachers, ownerId }) {
    return `
      <div class="page-header"><div><p class="eyebrow">Devolução segura</p><h2>Devolver equipamentos</h2><p>Escolha um empréstimo para começar a devolução.</p></div></div>
      ${currentUser.role === 'teacher' ? `<section class="other-teacher-panel">
        <div class="other-teacher-panel__icon">${icon('users')}</div>
        <div><h3>Devolver equipamentos de outro professor</h3><p>Selecione quem retirou os equipamentos. Seu nome ficará registrado como responsável pela devolução.</p></div>
        <div class="field"><label for="loan-owner">Retirado por</label><select class="select" id="loan-owner"><option value="${currentUser.id}">Meus empréstimos</option>${teachers.filter((teacher) => teacher.id !== currentUser.id).map((teacher) => `<option value="${teacher.id}" ${ownerId === teacher.id ? 'selected' : ''}>${teacher.name}</option>`).join('')}</select></div>
      </section>` : ''}
      <section class="stack" aria-label="Empréstimos para devolução">
        ${loans.length ? loans.map((loan) => `
          <article class="return-loan-card card">
            <div class="return-loan-card__icon">${icon('laptop', { size: 24 })}</div>
            <div class="return-loan-card__main"><div class="cluster"><h3>Empréstimo ${loan.number}</h3>${Badge(loan.status)}</div><p>${loan.room.name} · ${loan.equipmentIds.length} equipamentos · retirado em ${formatDate(loan.borrowedAt)} às ${formatTime(loan.borrowedAt)}</p><small>Retirado por: <strong>${loan.teacher.name}</strong></small></div>
            <button class="button button--primary" type="button" data-start-return="${loan.id}">${icon('return')}<span>Iniciar devolução</span></button>
          </article>`).join('') : `<div class="card inline-empty inline-empty--large">${icon('check', { size: 27 })}<span><strong>Nenhum empréstimo aguardando devolução.</strong><small>Quando houver equipamentos em uso, eles aparecerão aqui.</small></span></div>`}
      </section>`;
  }

  renderFlow({ loan, draft, currentUser, teachers }) {
    const identified = new Set([...loan.returnedEquipmentIds, ...draft.equipmentIds]);
    const total = loan.equipmentIds.length;
    const completed = identified.size === total;
    return `
      <section class="flow-header"><div><p class="eyebrow">Empréstimo ${loan.number}</p><h2>Identifique os equipamentos</h2><p>${loan.room.name} · retirado por ${loan.teacher.name}</p></div><button class="button button--ghost" type="button" data-action="cancel-return">${icon('close')}<span>Cancelar</span></button></section>
      <section class="return-progress card" aria-label="Progresso da devolução"><div class="return-progress__header"><span>${completed ? icon('check') : icon('return')}</span><div><strong>${identified.size} de ${total} equipamentos identificados</strong><p>${completed ? 'Todos os equipamentos foram identificados.' : 'Escaneie ou digite o código dos itens restantes.'}</p></div><span class="return-progress__number">${Math.round((identified.size / total) * 100)}%</span></div><div class="progress-bar"><span style="width:${(identified.size / total) * 100}%"></span></div></section>
      <div class="return-flow-grid">
        <div class="stack">
          ${QRScanner.render()}
          <section class="card"><header class="card__header"><div><h2 class="card__title">Digitar código</h2><p class="card__subtitle">Use esta opção se não puder usar a câmera.</p></div></header><div class="card__content"><form id="return-code-form" class="manual-code-form" novalidate><label class="visually-hidden" for="return-code">Código do equipamento</label><input class="input" id="return-code" name="code" placeholder="Ex.: NB-001" autocomplete="off"/><button class="button button--primary" type="submit">${icon('plus')}<span>Identificar</span></button><p class="field__error" id="return-code-message" role="alert"></p></form></div></section>
        </div>
        <aside class="card return-checklist"><header class="card__header"><div><h2 class="card__title">Lista do empréstimo</h2><p class="card__subtitle">Confira item por item.</p></div></header><div class="card__content"><ul role="list">${loan.equipment.map((item) => {
          const done = identified.has(item.id);
          return `<li class="${done ? 'is-returned' : ''}"><span>${icon(item.type === 'Tablet' ? 'tablet' : 'laptop')}</span><span><strong>${item.code}</strong><small>${item.brand} ${item.model}</small></span><span>${done ? `${icon('check')} Identificado` : 'Aguardando'}</span></li>`;
        }).join('')}</ul></div></aside>
      </div>
      <section class="return-footer card"><div><span>Retirado por <strong>${loan.teacher.name}</strong></span><span>Devolvido por <strong>${currentUser.name}</strong></span></div><button class="button button--success" type="button" data-action="confirm-return" ${completed ? '' : 'disabled'}>${icon('check')}<span>Confirmar devolução</span></button></section>`;
  }
}
