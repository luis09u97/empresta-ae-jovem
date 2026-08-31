export class User {
  constructor({ id, name, email, username, password, role, status = 'enabled', avatar = '' }) {
    Object.assign(this, { id, name, email, username, password, role, status, avatar });
  }

  get isAdmin() { return this.role === 'admin'; }
  get firstName() { return this.name.split(' ')[0]; }
}
