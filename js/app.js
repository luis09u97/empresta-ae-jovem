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

    const controller = ({ [ROUTES.DASHBOARD]: this.dashboardController, [ROUTES.NEW_LOAN]: this.loanController, [ROUTES.RETURNS]: this.returnController, [ROUTES.LOANS]: this.historyController, [ROUTES.HISTORY]: this.historyController, [ROUTES.EQUIPMENT]: this.equipmentController, [ROUTES.ROOMS]: this.roomController, [ROUTES.CARTS]: this.cartController, [ROUTES.MAINTENANCE]: this.maintenanceController, [ROUTES.PROBLEMS]: this.maintenanceController, [ROUTES.TEACHERS]: this.teacherController })[route] ?? null;
    const content = controller?.render() ?? '<section class="card"><div class="empty-state"><h2>Funcionalidade em preparação</h2><p>Esta seção será disponibilizada na próxima etapa.</p></div></section>';
    this.root.innerHTML = AppShell({
      user: this.state.currentUser,
      activeRoute: route,
      content,
    });
    this.bindShell();
    controller?.bind(() => this.render(this.state.route, this.state.routeParams));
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
