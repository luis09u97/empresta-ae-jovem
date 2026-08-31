import { AppState } from './state/AppState.js';
import { StorageService } from './services/StorageService.js';
import { Router } from './utils/Router.js';

class Application {
  constructor() {
    this.root = document.querySelector('#app');
    this.state = new AppState();
    this.storage = new StorageService();
    this.router = new Router((route, params) => this.render(route, params));
  }

  start() {
    this.router.start();
  }

  render(route, params) {
    this.state.patch({ route, routeParams: params });
    this.root.innerHTML = `
      <main id="main-content" class="boot-message" tabindex="-1">
        <p>Estrutura pronta. Interface em construção.</p>
      </main>`;
    document.querySelector('#main-content')?.focus({ preventScroll: true });
  }
}

new Application().start();
