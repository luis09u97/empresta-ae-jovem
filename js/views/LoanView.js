import { icon } from '../components/Icon.js';
import { RoomCard } from '../components/RoomCard.js';
import { EquipmentCard } from '../components/EquipmentCard.js';
import { formatDateTime } from '../utils/formatters.js';
import { QRScanner } from '../components/QRScanner.js';

const steps = [['1', 'Sala'], ['2', 'Equipamentos'], ['3', 'Confirmação']];

const Progress = (current) => `
  <ol class="stepper" aria-label="Etapas do empréstimo">
    ${steps.map(([number, label], index) => `<li class="stepper__item ${current > index + 1 ? 'is-complete' : ''} ${current === index + 1 ? 'is-current' : ''}" ${current === index + 1 ? 'aria-current="step"' : ''}><span>${current > index + 1 ? icon('check', { size: 16 }) : number}</span><strong>${label}</strong></li>`).join('')}
  </ol>`;

export class LoanView {
  render({ draft, rooms, availableEquipment, selectedEquipment, user, selectedRoom, blockedLoan }) {
    if (blockedLoan) return this.renderBlocked(blockedLoan);
    return `
      <section class="flow-header">
        <div><p class="eyebrow">Retirada de equipamentos</p><h2>Novo empréstimo</h2><p>Siga as etapas abaixo. Leva menos de um minuto.</p></div>
        <button class="button button--ghost" type="button" data-action="cancel-loan">${icon('close')}<span>Cancelar</span></button>
      </section>
      ${Progress(draft.step)}
      <section class="card flow-card">
        ${draft.step === 1 ? this.roomStep(rooms, draft.roomId) : ''}
        ${draft.step === 2 ? this.equipmentStep(availableEquipment, selectedEquipment, selectedRoom) : ''}
        ${draft.step === 3 ? this.confirmStep({ user, selectedRoom, selectedEquipment }) : ''}
      </section>`;
  }

  renderBlocked(loan) {
    return `<section class="blocked-state card">
      <div class="blocked-state__icon">${icon('warning', { size: 31 })}</div>
      <p class="eyebrow">Ação necessária</p><h2>Empréstimo bloqueado</h2>
      <p>Você ainda possui equipamentos que não foram devolvidos.</p>
      <div class="blocked-summary"><span>Pendentes</span><strong>${loan.pendingCount} equipamentos</strong><span>Empréstimo</span><strong>${loan.number}</strong></div>
      <button class="button button--primary" type="button" data-action="go-to-return">${icon('return')}<span>Realizar devolução</span></button>
    </section>`;
  }

  roomStep(rooms, selectedId) {
    return `<header class="flow-card__header"><span class="flow-card__number">1</span><div><h2>Selecione a sala</h2><p>Onde os equipamentos serão utilizados?</p></div></header>
      <div class="flow-card__content"><div class="room-grid">${rooms.map((room) => RoomCard({ room, selected: room.id === selectedId })).join('')}</div></div>
      <footer class="flow-card__actions"><span class="selection-hint">${selectedId ? 'Sala selecionada. Você já pode continuar.' : 'Escolha uma sala para continuar.'}</span><button class="button button--primary" type="button" data-action="loan-next" ${selectedId ? '' : 'disabled'}><span>Continuar</span>${icon('arrowRight')}</button></footer>`;
  }

  equipmentStep(available, selected, room) {
    return `<header class="flow-card__header"><span class="flow-card__number">2</span><div><h2>Adicione os equipamentos</h2><p>${room?.name ?? 'Sala'} · use o código de identificação de cada item.</p></div><span class="selection-count"><strong>${selected.length}</strong> adicionados</span></header>
      <div class="flow-card__content stack">
        ${QRScanner.render()}
        <section class="manual-code-panel" aria-labelledby="manual-code-title">
          <div class="manual-code-panel__icon">${icon('laptop', { size: 25 })}</div>
          <div><h3 id="manual-code-title">Digitar código manualmente</h3><p>O código fica na etiqueta do equipamento. Exemplo: NB-001.</p></div>
          <form id="equipment-code-form" class="manual-code-form" novalidate>
            <label class="visually-hidden" for="equipment-code">Digite o código do equipamento</label>
            <input class="input" id="equipment-code" name="code" placeholder="Ex.: NB-001" autocomplete="off" aria-describedby="equipment-code-message" />
            <button class="button button--primary" type="submit">${icon('plus')}<span>Adicionar</span></button>
            <p class="field__error" id="equipment-code-message" role="alert"></p>
          </form>
        </section>
        ${selected.length ? `<section><div class="section-heading"><div><h3>Equipamentos adicionados</h3><p>Confira os itens antes de continuar.</p></div></div><div class="equipment-grid equipment-grid--selected">${selected.map((item) => EquipmentCard({ equipment: item, selected: true, action: 'remove' })).join('')}</div></section>` : `<div class="inline-empty">${icon('clipboard')}<span>Nenhum equipamento adicionado ainda.</span></div>`}
        <details class="available-equipment"><summary>Ver equipamentos disponíveis para demonstração <span>${available.length}</span></summary><div class="equipment-grid">${available.slice(0, 8).map((item) => EquipmentCard({ equipment: item })).join('')}</div></details>
      </div>
      <footer class="flow-card__actions"><button class="button button--secondary" type="button" data-action="loan-back">${icon('chevronLeft')}<span>Voltar</span></button><button class="button button--primary" type="button" data-action="loan-next" ${selected.length ? '' : 'disabled'}><span>Conferir empréstimo</span>${icon('arrowRight')}</button></footer>`;
  }

  confirmStep({ user, selectedRoom, selectedEquipment }) {
    return `<header class="flow-card__header"><span class="flow-card__number">3</span><div><h2>Confira antes de confirmar</h2><p>Verifique se todos os dados estão corretos.</p></div></header>
      <div class="flow-card__content confirmation-layout">
        <dl class="confirmation-summary">
          <div><dt>Professor</dt><dd>${user.name}</dd></div><div><dt>Sala</dt><dd>${selectedRoom.name}</dd></div>
          <div><dt>Equipamentos</dt><dd>${selectedEquipment.length}</dd></div><div><dt>Data e horário</dt><dd>${formatDateTime(new Date())}</dd></div>
        </dl>
        <section class="confirmation-equipment"><h3>Itens selecionados</h3><ul role="list">${selectedEquipment.map((item) => `<li><span>${icon(item.type === 'Tablet' ? 'tablet' : 'laptop')}</span><span><strong>${item.code}</strong><small>${item.brand} ${item.model}</small></span>${icon('check')}</li>`).join('')}</ul></section>
      </div>
      <footer class="flow-card__actions"><button class="button button--secondary" type="button" data-action="loan-back">${icon('chevronLeft')}<span>Voltar</span></button><button class="button button--success" type="button" data-action="confirm-loan">${icon('check')}<span>Confirmar empréstimo</span></button></footer>`;
  }
}
