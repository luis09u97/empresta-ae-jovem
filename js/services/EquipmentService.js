import { Equipment } from '../models/Equipment.js';
import { normalizeEquipmentCode } from '../utils/validators.js';
import { uid } from '../utils/helpers.js';

export class EquipmentService {
  constructor(storageService) { this.storage = storageService; }

  list(filters = {}) {
    let items = this.storage.read().equipment.map((item) => new Equipment(item));
    if (filters.status && filters.status !== 'all') items = items.filter((item) => item.status === filters.status);
    if (filters.type && filters.type !== 'all') items = items.filter((item) => item.type.toLowerCase() === filters.type.toLowerCase());
    if (filters.search) {
      const term = filters.search.trim().toLowerCase();
      items = items.filter((item) => [item.code, item.brand, item.model, item.assetNumber].some((value) => value.toLowerCase().includes(term)));
    }
    return items;
  }

  getById(id) { return this.list().find((item) => item.id === id) ?? null; }
  findByCode(code) { return this.list().find((item) => item.code === normalizeEquipmentCode(code)) ?? null; }

  create(payload) {
    const code = normalizeEquipmentCode(payload.code);
    if (this.findByCode(code)) throw new Error('Já existe um equipamento com este código.');
    const item = new Equipment({ ...payload, id: uid('equipment'), code });
    this.storage.update((database) => database.equipment.push(item));
    return item;
  }

  update(id, payload) {
    return this.storage.update((database) => {
      const item = database.equipment.find((candidate) => candidate.id === id);
      if (!item) throw new Error('Equipamento não encontrado.');
      Object.assign(item, payload, payload.code ? { code: normalizeEquipmentCode(payload.code) } : {});
      return item;
    });
  }

  setStatus(ids, status, roomId = null) {
    this.storage.update((database) => database.equipment.forEach((item) => {
      if (ids.includes(item.id)) Object.assign(item, { status, currentRoomId: roomId });
    }));
  }
}
