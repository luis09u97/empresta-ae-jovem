import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';

export class RoomView {
  render({ rooms }) {
    return `
      <div class="page-header"><div><p class="eyebrow">Ambientes da escola</p><h2>Salas</h2><p>Gerencie os locais disponíveis para empréstimos.</p></div><button class="button button--primary" type="button" data-action="add-room">${icon('plus')}<span>Cadastrar sala</span></button></div>
      <section class="management-summary"><article><span>${icon('room')}</span><div><strong>${rooms.length}</strong><small>Salas cadastradas</small></div></article><article><span>${icon('check')}</span><div><strong>${rooms.filter((room) => room.status === 'available').length}</strong><small>Disponíveis</small></div></article><article><span>${icon('laptop')}</span><div><strong>${rooms.reduce((sum, room) => sum + room.activeLoans, 0)}</strong><small>Com empréstimos</small></div></article></section>
      <section class="management-grid" aria-label="Salas cadastradas">${rooms.map((room) => `<article class="management-card card"><div class="management-card__top"><span class="management-card__icon">${icon('room', { size: 23 })}</span>${Badge(room.status)}</div><div class="management-card__body"><h3>${room.name}</h3><p>${room.floor} · capacidade para ${room.capacity} pessoas</p>${room.description ? `<small>${room.description}</small>` : ''}</div><div class="management-card__metric"><span>Empréstimos ativos</span><strong>${room.activeLoans}</strong></div><footer><button class="button button--secondary button--block" type="button" data-edit-room="${room.id}">${icon('edit')}<span>Editar sala</span></button></footer></article>`).join('')}</section>`;
  }
}
