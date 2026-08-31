import { AppState } from './state/AppState.js';
import { StorageService } from './services/StorageService.js';
import { Router } from './utils/Router.js';
import { AuthService } from './services/AuthService.js';
import { AuthController } from './controllers/AuthController.js';
import { AppShell } from './components/AppShell.js';
import { Toast } from './components/Toast.js';
import { ROUTES } from './utils/constants.js';

class Application {
  constructor() {
    this.root = document.querySelector('#app');
    this.state = new AppState();
    this.storage = new StorageService();
    this.authService = new AuthService(this.storage);
    this.state.currentUser = this.authService.getSession();
    this.authController = new AuthController({ root: this.root, state: this.state, authService: this.authService });
    this.router = new Router((route, params) => this.render(route, params));
  }

  start() {
    this.router.start();
  }

  render(route, params) {
    this.state.patch({ route, routeParams: params });
    if (!this.state.currentUser) {
      if (route !== ROUTES.LOGIN) return this.state.navigate(ROUTES.LOGIN);
      this.authController.render();
      return;
    }
    if (route === ROUTES.LOGIN) return this.state.navigate(ROUTES.DASHBOARD);

    this.root.innerHTML = AppShell({
      user: this.state.currentUser,
      activeRoute: route,
      content: '<section class="card"><div class="empty-state"><h2>Área autenticada pronta</h2><p>As funcionalidades desta seção estão sendo conectadas.</p></div></section>',
    });
    this.bindShell();
    document.querySelector('#main-content')?.focus({ preventScroll: true });
  }

  bindShell() {
    document.querySelectorAll('[data-route]').forEach((element) => element.addEventListener('click', () => this.state.navigate(element.dataset.route)));
    document.querySelector('[data-action="logout"]')?.addEventListener('click', () => this.authController.logout());
    document.querySelectorAll('[data-role]').forEach((element) => element.addEventListener('click', () => {
      if (element.dataset.role === this.state.currentUser.role) return;
      const user = this.authService.switchRole(element.dataset.role);
      this.state.patch({ currentUser: user });
      Toast.show(`Perfil alterado para ${user.role === 'admin' ? 'Administrador' : 'Professor'}.`, 'info');
      this.state.navigate(ROUTES.DASHBOARD);
    }));
    document.querySelector('[data-action="reminder"]')?.addEventListener('click', () => Toast.show('O lembrete de devolução será exibido aqui.', 'info'));
  }
}

new Application().start();
