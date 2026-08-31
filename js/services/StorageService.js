import { STORAGE_KEYS } from '../utils/constants.js';
import { clone } from '../utils/helpers.js';
import { seedData } from '../data/mockData.js';

export class StorageService {
  constructor(storage = window.localStorage) {
    this.storage = storage;
    this.ensureDatabase();
  }

  ensureDatabase() {
    if (!this.storage.getItem(STORAGE_KEYS.DATABASE)) this.write(seedData);
  }

  read() {
    try {
      return JSON.parse(this.storage.getItem(STORAGE_KEYS.DATABASE)) ?? clone(seedData);
    } catch {
      this.write(seedData);
      return clone(seedData);
    }
  }

  write(database) {
    // TODO: substituir armazenamento local por API/backend futuramente.
    this.storage.setItem(STORAGE_KEYS.DATABASE, JSON.stringify(database));
    return clone(database);
  }

  update(mutator) {
    const database = this.read();
    const result = mutator(database) ?? database;
    this.write(database);
    return clone(result);
  }

  reset() {
    return this.write(seedData);
  }
}
