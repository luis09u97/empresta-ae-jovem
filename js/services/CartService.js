import { Cart } from '../models/Cart.js';
import { uid } from '../utils/helpers.js';

export class CartService {
  constructor(storageService) { this.storage = storageService; }
  list() { return this.storage.read().carts.map((item) => new Cart(item)); }
  getById(id) { return this.list().find((item) => item.id === id) ?? null; }
  create(payload) {
    const cart = new Cart({ id: uid('cart'), ...payload });
    this.storage.update((database) => database.carts.push(cart));
    return cart;
  }
  update(id, payload) {
    return this.storage.update((database) => {
      const cart = database.carts.find((item) => item.id === id);
      if (!cart) throw new Error('Carrinho não encontrado.');
      Object.assign(cart, payload);
      return cart;
    });
  }
}
