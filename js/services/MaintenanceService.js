import { Maintenance } from '../models/Maintenance.js';
import { uid } from '../utils/helpers.js';

export class MaintenanceService {
  constructor(storageService) { this.storage = storageService; }
  list() { return this.storage.read().maintenance.map((item) => new Maintenance(item)); }
  listForReporter(userId) { return this.list().filter((item) => item.reportedById === userId); }
  create(payload) {
    const record = new Maintenance({ id: uid('maintenance'), openedAt: new Date().toISOString(), status: 'open', ...payload });
    this.storage.update((database) => {
      database.maintenance.unshift(record);
      const equipment = database.equipment.find((item) => item.id === record.equipmentId);
      if (equipment) Object.assign(equipment, { status: 'maintenance', currentRoomId: null, notes: record.description });
    });
    return record;
  }
  resolve(id, resolution) {
    return this.storage.update((database) => {
      const record = database.maintenance.find((item) => item.id === id);
      if (!record) throw new Error('Registro de manutenção não encontrado.');
      Object.assign(record, { status: 'resolved', resolution, resolvedAt: new Date().toISOString() });
      const equipment = database.equipment.find((item) => item.id === record.equipmentId);
      if (equipment) Object.assign(equipment, { status: 'available', notes: '' });
      return record;
    });
  }
}
