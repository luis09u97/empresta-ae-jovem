import { ROUTES } from '../utils/constants.js';

export class AppState extends EventTarget {
  constructor() {
    super();
    this.currentUser = null;
    this.route = ROUTES.LOGIN;
    this.routeParams = {};
    this.loanDraft = { roomId: null, equipmentIds: [], step: 1 };
    this.returnDraft = { loanId: null, equipmentIds: [], returnedById: null, ownerId: null };
  }

  patch(changes, eventName = 'change') {
    Object.assign(this, changes);
    this.dispatchEvent(new CustomEvent(eventName, { detail: changes }));
  }

  navigate(route, params = {}) {
    this.route = route;
    this.routeParams = params;
    const query = new URLSearchParams(params).toString();
    window.location.hash = `#/${route}${query ? `?${query}` : ''}`;
  }

  resetLoanDraft() { this.loanDraft = { roomId: null, equipmentIds: [], step: 1 }; }
  resetReturnDraft() { this.returnDraft = { loanId: null, equipmentIds: [], returnedById: null, ownerId: null }; }
}
