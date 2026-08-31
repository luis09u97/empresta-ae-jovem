import { LoginView } from '../views/LoginView.js';
import { ROUTES } from '../utils/constants.js';

export class AuthController {
  constructor({ root, state, authService }) {
    Object.assign(this, { root, state, authService });
    this.view = new LoginView();
  }

  render() {
    this.root.innerHTML = this.view.render();
    this.view.bind({
      onSubmit: (identifier, password) => this.login(identifier, password),
      onDemoLogin: (identifier, password) => this.login(identifier, password),
    });
    document.querySelector('#main-content')?.focus({ preventScroll: true });
  }

  async login(identifier, password) {
    const user = await this.authService.login(identifier, password);
    this.state.patch({ currentUser: user });
    this.state.navigate(ROUTES.DASHBOARD);
  }

  logout() {
    this.authService.logout();
    this.state.resetLoanDraft();
    this.state.resetReturnDraft();
    this.state.patch({ currentUser: null });
    this.state.navigate(ROUTES.LOGIN);
  }
}
