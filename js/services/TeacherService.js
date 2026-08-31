import { User } from '../models/User.js';

export class TeacherService {
  constructor(storageService) { this.storage = storageService; }
  list() { return this.storage.read().users.filter((item) => item.role === 'teacher').map((item) => new User(item)); }
  getById(id) { return this.list().find((item) => item.id === id) ?? null; }
  setStatus(id, status) {
    return this.storage.update((database) => {
      const user = database.users.find((item) => item.id === id && item.role === 'teacher');
      if (!user) throw new Error('Professor não encontrado.');
      user.status = status;
      return user;
    });
  }
}
