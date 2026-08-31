export class Equipment {
  constructor({ id, code, type, brand, model, assetNumber, status = 'available', cartId = null, currentRoomId = null, notes = '' }) {
    Object.assign(this, { id, code, type, brand, model, assetNumber, status, cartId, currentRoomId, notes });
  }

  get isAvailable() { return this.status === 'available'; }
  get displayName() { return `${this.brand} ${this.model}`; }
}
