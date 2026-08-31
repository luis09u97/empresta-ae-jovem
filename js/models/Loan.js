export class Loan {
  constructor({ id, number, teacherId, returnedById = null, roomId, equipmentIds = [], returnedEquipmentIds = [], borrowedAt, returnedAt = null, status = 'active' }) {
    Object.assign(this, { id, number, teacherId, returnedById, roomId, equipmentIds, returnedEquipmentIds, borrowedAt, returnedAt, status });
  }

  get pendingCount() { return this.equipmentIds.length - this.returnedEquipmentIds.length; }
  get isComplete() { return this.pendingCount === 0; }
}
