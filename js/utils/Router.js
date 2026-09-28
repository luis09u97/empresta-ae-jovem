import { ROUTES } from './constants.js';

export class Router {
  constructor(onChange) {
    this.onChange = onChange;
    this.handle = this.handle.bind(this);
  }

  start() {
    window.addEventListener('hashchange', this.handle);
    this.handle();
  }

  handle() {
    const raw = window.location.hash.replace(/^#\/?/, '') || ROUTES.LOGIN;
    const [route, query = ''] = raw.split('?');
    this.onChange(route, Object.fromEntries(new URLSearchParams(query)));
  }
}
