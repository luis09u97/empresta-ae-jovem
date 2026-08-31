import { History } from '../models/History.js';

export class HistoryService {
  constructor(storageService) { this.storage = storageService; }
  list() { return this.storage.read().history.map((item) => new History(item)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); }
}
