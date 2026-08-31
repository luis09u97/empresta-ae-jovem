import { STORAGE_KEYS } from '../utils/constants.js';
import { User } from '../models/User.js';

export class AuthService {
  constructor(storageService, sessionStorage = window.localStorage) {
    this.storageService = storageService;
    this.sessionStorage = sessionStorage;
  }

  async login(identifier, password) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    const normalized = identifier.trim().toLowerCase();
    const user = this.storageService.read().users.find((candidate) =>
      [candidate.email, candidate.username].some((value) => value.toLowerCase() === normalized)
      && candidate.password === password
    );
    if (!user) throw new Error('Usuário ou senha incorretos. Confira os dados e tente novamente.');
    return this.saveSession(user);
  }

  saveSession(user) {
    const safeUser = { ...user };
    delete safeUser.password;
    // TODO: substituir sessão local por autenticação segura via API/backend.
    this.sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(safeUser));
    return new User(safeUser);
  }

  getSession() {
    try {
      const data = JSON.parse(this.sessionStorage.getItem(STORAGE_KEYS.SESSION));
      return data ? new User(data) : null;
    } catch {
      this.logout();
      return null;
    }
  }

  logout() {
    this.sessionStorage.removeItem(STORAGE_KEYS.SESSION);
  }

  switchRole(role) {
    const users = this.storageService.read().users;
    const demoUser = users.find((user) => user.role === role && user.status === 'enabled');
    return this.saveSession(demoUser);
  }
}
