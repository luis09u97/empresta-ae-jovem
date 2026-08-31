export class Cart {
  constructor({ id, code, name, type, capacity, status = 'available', location = '' }) {
    Object.assign(this, { id, code, name, type, capacity, status, location });
  }
}
