import { Badge } from './Badge.js';
import { icon } from './Icon.js';

export const EquipmentCard = ({ equipment, selected = false, action = 'add' }) => `
  <article class="equipment-card ${selected ? 'equipment-card--selected' : ''}">
    <div class="equipment-card__top"><span class="equipment-card__icon">${icon(equipment.type === 'Tablet' ? 'tablet' : 'laptop')}</span>${Badge(equipment.status)}</div>
    <div class="equipment-card__body"><strong>${equipment.code}</strong><span>${equipment.type}</span><small>${equipment.brand} · ${equipment.model}</small></div>
    <button class="button button--${action === 'remove' ? 'ghost' : 'secondary'} button--block" type="button" data-equipment-${action}="${equipment.id}" ${equipment.status !== 'available' && action === 'add' ? 'disabled' : ''}>
      ${icon(action === 'remove' ? 'delete' : 'plus')}<span>${action === 'remove' ? 'Remover' : 'Adicionar'}</span>
    </button>
  </article>`;
