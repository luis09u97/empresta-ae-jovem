import { icon } from './Icon.js';

export const RoomCard = ({ room, selected = false }) => `
  <button class="room-card" type="button" data-room-id="${room.id}" aria-pressed="${selected}">
    <span class="room-card__icon">${icon('room', { size: 23 })}</span>
    <span class="room-card__text"><strong>${room.name}</strong><small>${room.floor} · até ${room.capacity} pessoas</small></span>
    <span class="room-card__check">${icon('check', { size: 17 })}</span>
  </button>`;
