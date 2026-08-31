export class Maintenance {
  constructor({ id, equipmentId, description, reportedById, openedAt, resolvedAt = null, status = 'open', resolution = '' }) {
    Object.assign(this, { id, equipmentId, description, reportedById, openedAt, resolvedAt, status, resolution });
  }
}
