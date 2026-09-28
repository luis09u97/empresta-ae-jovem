import { STORAGE_KEYS } from '../utils/constants.js';
import { clone } from '../utils/helpers.js';
import { seedData } from '../data/mockData.js';
import { SupabaseRestClient } from './SupabaseRestClient.js';

export class StorageService {
  constructor(storage = window.localStorage) {
    this.storage = storage;
    this.remote = new SupabaseRestClient();
    this.syncTimer = null;
    this.ensureDatabase();
    this.syncFromRemote();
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
    this.storage.setItem(STORAGE_KEYS.DATABASE, JSON.stringify(database));
    this.scheduleRemoteSync(database);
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

  async syncFromRemote() {
    try {
      const cached = this.read();
      const remoteDatabase = await this.remote.loadDatabase(cached);
      if (remoteDatabase) {
        this.storage.setItem(STORAGE_KEYS.DATABASE, JSON.stringify(remoteDatabase));
        window.dispatchEvent(new CustomEvent('empresta-ae:database-synced'));
        return;
      }
    } catch (error) {
      console.info('Supabase indisponível. Usando armazenamento local.', error.message);
    }
  }

  scheduleRemoteSync(database) {
    window.clearTimeout(this.syncTimer);
    this.syncTimer = window.setTimeout(() => {
      this.remote.saveDatabase(database).catch((error) => {
        console.info('Não foi possível sincronizar com o Supabase.', error.message);
      });
    }, 300);
  }
}
