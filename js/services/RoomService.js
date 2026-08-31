import { Room } from '../models/Room.js';
import { uid } from '../utils/helpers.js';

export class RoomService {
  constructor(storageService) { this.storage = storageService; }
  list() { return this.storage.read().rooms.map((item) => new Room(item)); }
  getById(id) { return this.list().find((item) => item.id === id) ?? null; }
  create(payload) {
    const room = new Room({ id: uid('room'), ...payload });
    this.storage.update((database) => database.rooms.push(room));
    return room;
  }
  update(id, payload) {
    return this.storage.update((database) => {
      const room = database.rooms.find((item) => item.id === id);
      if (!room) throw new Error('Sala não encontrada.');
      Object.assign(room, payload);
      return room;
    });
  }
}
