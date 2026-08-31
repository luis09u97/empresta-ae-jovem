export class Room {
  constructor({ id, name, floor, capacity, status = 'available', description = '' }) {
    Object.assign(this, { id, name, floor, capacity, status, description });
  }
}
