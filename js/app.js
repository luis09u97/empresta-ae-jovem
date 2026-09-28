import { AppState } from './state/AppState.js';
import { StorageService } from './services/StorageService.js';
import { Router } from './utils/Router.js';
import { AuthService } from './services/AuthService.js';
import { AuthController } from './controllers/AuthController.js';
import { AppShell } from './components/AppShell.js';
import { Toast } from './components/Toast.js';
import { ROUTES } from './utils/constants.js';
import { EquipmentService } from './services/EquipmentService.js';
import { RoomService } from './services/RoomService.js';
import { MaintenanceService } from './services/MaintenanceService.js';
import { LoanService } from './services/LoanService.js';
import { DashboardController } from './controllers/DashboardController.js';
import { LoanController } from './controllers/LoanController.js';
import { TeacherService } from './services/TeacherService.js';
import { ReturnController } from './controllers/ReturnController.js';
import { HistoryService } from './services/HistoryService.js';
import { HistoryController } from './controllers/HistoryController.js';
import { EquipmentController } from './controllers/EquipmentController.js';
import { RoomController } from './controllers/RoomController.js';
import { CartService } from './services/CartService.js';
import { CartController } from './controllers/CartController.js';
import { MaintenanceController } from './controllers/MaintenanceController.js';
import { TeacherController } from './controllers/TeacherController.js';
import { Tutorial } from './components/Tutorial.js';
import { Modal } from './components/Modal.js';
import { icon } from './components/Icon.js';
import { SettingsController } from './controllers/SettingsController.js';
import { FeedbackView } from './views/FeedbackView.js';
import { InfoPagesView } from './views/InfoPagesView.js';

class Application {
  constructor() {
    this.root = document.querySelector('#app');
    this.state = new AppState();
    this.storage = new StorageService();
    this.authService = new AuthService(this.storage);
    this.equipmentService = new EquipmentService(this.storage);
    this.roomService = new RoomService(this.storage);
    this.maintenanceService = new MaintenanceService(this.storage);
    this.loanService = new LoanService(this.storage, this.equipmentService);
    this.teacherService = new TeacherService(this.storage);
    this.cartService = new CartService(this.storage);
    this.historyService = new HistoryService(this.storage);
    this.tutorial = new Tutorial();
    this.state.currentUser = this.authService.getSession();
    this.authController = new AuthController({ root: this.root, state: this.state, authService: this.authService });
    this.dashboardController = new DashboardController({ state: this.state, loanService: this.loanService, roomService: this.roomService, maintenanceService: this.maintenanceService, equipmentService: this.equipmentService, teacherService: this.teacherService });
    this.loanController = new LoanController({ state: this.state, loanService: this.loanService, roomService: this.roomService, equipmentService: this.equipmentService });
    this.returnController = new ReturnController({ state: this.state, loanService: this.loanService, equipmentService: this.equipmentService, teacherService: this.teacherService });
    this.historyController = new HistoryController({ state: this.state, loanService: this.loanService, teacherService: this.teacherService, roomService: this.roomService });
    this.equipmentController = new EquipmentController({ equipmentService: this.equipmentService, roomService: this.roomService });
    this.roomController = new RoomController({ roomService: this.roomService, loanService: this.loanService });
    this.cartController = new CartController({ cartService: this.cartService, equipmentService: this.equipmentService });
    this.maintenanceController = new MaintenanceController({ state: this.state, maintenanceService: this.maintenanceService, equipmentService: this.equipmentService, teacherService: this.teacherService, loanService: this.loanService });
    this.teacherController = new TeacherController({ state: this.state, teacherService: this.teacherService, loanService: this.loanService });
    this.settingsController = new SettingsController({ state: this.state, storageService: this.storage });
    this.feedbackView = new FeedbackView();
    this.infoPagesView = new InfoPagesView();
    this.router = new Router((route, params) => this.render(route, params));
  }

  start() {
    window.addEventListener('empresta-ae:database-synced', () => {
      if (this.state.currentUser) this.render(this.state.route, this.state.routeParams);
    });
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

    const adminOnlyRoutes = new Set([ROUTES.EQUIPMENT, ROUTES.TEACHERS, ROUTES.ROOMS, ROUTES.CARTS, ROUTES.MAINTENANCE, ROUTES.SETTINGS]);
    const teacherOnlyRoutes = new Set([ROUTES.NEW_LOAN, ROUTES.PROBLEMS]);
    if (this.state.currentUser.role !== 'admin' && adminOnlyRoutes.has(route)) return this.state.navigate(ROUTES.DASHBOARD);
    if (this.state.currentUser.role === 'admin' && teacherOnlyRoutes.has(route)) return this.state.navigate(ROUTES.DASHBOARD);

    const controller = ({ [ROUTES.DASHBOARD]: this.dashboardController, [ROUTES.NEW_LOAN]: this.loanController, [ROUTES.RETURNS]: this.returnController, [ROUTES.LOANS]: this.historyController, [ROUTES.HISTORY]: this.historyController, [ROUTES.EQUIPMENT]: this.equipmentController, [ROUTES.ROOMS]: this.roomController, [ROUTES.CARTS]: this.cartController, [ROUTES.MAINTENANCE]: this.maintenanceController, [ROUTES.PROBLEMS]: this.maintenanceController, [ROUTES.TEACHERS]: this.teacherController, [ROUTES.SETTINGS]: this.settingsController })[route] ?? null;
    const staticPages = {
      [ROUTES.FEEDBACK]: () => this.feedbackView.render(),
      [ROUTES.MANUAL]: () => this.infoPagesView.renderManual(),
      [ROUTES.ABOUT]: () => this.infoPagesView.renderAbout(),
      [ROUTES.TERMS]: () => this.infoPagesView.renderTerms(),
    };
    const content = staticPages[route]?.() ?? controller?.render() ?? '<section class="card"><div class="empty-state"><h2>Funcionalidade em preparação</h2><p>Esta seção será disponibilizada na próxima etapa.</p></div></section>';
    this.root.innerHTML = AppShell({
      user: this.state.currentUser,
      activeRoute: route,
      content,
    });
    this.bindShell();
    controller?.bind(() => this.render(this.state.route, this.state.routeParams));
    document.querySelector('#main-content')?.focus({ preventScroll: true });
    if (route === ROUTES.DASHBOARD && this.tutorial.shouldStart(this.state.currentUser.role)) setTimeout(() => {
      if (this.state.route === ROUTES.DASHBOARD && this.tutorial.shouldStart(this.state.currentUser.role)) this.tutorial.start(this.state.currentUser.role);
    }, 350);
  }

  bindShell() {
    document.querySelectorAll('[data-route]').forEach((element) => element.addEventListener('click', () => this.state.navigate(element.dataset.route)));
    const shell = document.querySelector('.app-shell');
    const menuButton = document.querySelector('.topbar__menu');
    const toggleMenu = (open = !shell?.classList.contains('is-menu-open')) => {
      shell?.classList.toggle('is-menu-open', open);
      menuButton?.setAttribute('aria-expanded', String(open));
      if (open) document.querySelector('.sidebar .nav-link')?.focus();
      else menuButton?.focus();
    };
    document.querySelectorAll('[data-action="toggle-menu"]').forEach((element) => element.addEventListener('click', () => toggleMenu()));
    shell?.addEventListener('keydown', (event) => { if (event.key === 'Escape' && shell.classList.contains('is-menu-open')) toggleMenu(false); });
    document.querySelector('[data-action="logout"]')?.addEventListener('click', () => this.authController.logout());
    document.querySelectorAll('[data-role]').forEach((element) => element.addEventListener('click', () => {
      if (element.dataset.role === this.state.currentUser.role) return;
      const user = this.authService.switchRole(element.dataset.role);
      this.state.resetLoanDraft();
      this.state.resetReturnDraft();
      this.state.patch({ currentUser: user });
      Toast.show(`Perfil alterado para ${user.role === 'admin' ? 'Administrador' : 'Professor'}.`, 'info');
      if (this.state.route === ROUTES.DASHBOARD) this.render(ROUTES.DASHBOARD, {});
      else this.state.navigate(ROUTES.DASHBOARD);
    }));
    document.querySelector('[data-action="tutorial"]')?.addEventListener('click', () => this.tutorial.start(this.state.currentUser.role, false));
    document.querySelector('[data-action="reminder"]')?.addEventListener('click', () => this.showReminder());
  }

  showReminder() {
    const user = this.state.currentUser;
    const active = user.role === 'admin' ? this.loanService.list().filter((loan) => ['active', 'pending'].includes(loan.status)) : this.loanService.activeForTeacher(user.id);
    const pending = active.reduce((total, loan) => total + loan.pendingCount, 0);
    Modal.open({
      title: 'Notificações',
      content: `<div class="notification-panel">
        ${pending ? `<article class="notification-item notification-item--warning"><span>${icon('return')}</span><div><strong>Devolução pendente</strong><p>${pending} ${pending === 1 ? 'equipamento ainda precisa' : 'equipamentos ainda precisam'} ser devolvido${pending === 1 ? '' : 's'}.</p><small>Agora</small></div></article>` : `<article class="notification-item notification-item--success"><span>${icon('check')}</span><div><strong>Sem devoluções pendentes</strong><p>Todos os equipamentos sob sua responsabilidade estão em dia.</p><small>Hoje</small></div></article>`}
        <article class="notification-item"><span>${icon('bell')}</span><div><strong>Lembrete do sistema</strong><p>Confira os equipamentos antes de registrar uma nova retirada.</p><small>21:30</small></div></article>
        <article class="notification-item"><span>${icon('clipboard')}</span><div><strong>Registros atualizados</strong><p>Histórico e empréstimos recentes estão sincronizados.</p><small>Hoje</small></div></article>
      </div>`,
      confirmLabel: pending ? 'Devolver agora' : 'Entendi',
      cancelLabel: pending ? 'Lembrar depois' : '',
      onConfirm: () => { if (pending) this.state.navigate(ROUTES.RETURNS); },
    });
  }
}

new Application().start();
