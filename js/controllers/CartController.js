import { CartView } from '../views/CartView.js';
import { Modal } from '../components/Modal.js';
import { Toast } from '../components/Toast.js';
import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';

export class CartController {
  constructor({ cartService, equipmentService }) { Object.assign(this, { cartService, equipmentService }); this.view = new CartView(); }
  getCarts() { const equipment = this.equipmentService.list(); return this.cartService.list().map((cart) => ({ ...cart, equipmentCount: equipment.filter((item) => item.cartId === cart.id).length })); }
  render() { return this.view.render({ carts: this.getCarts() }); }
  bind(rerender) {
    document.querySelector('[data-action="add-cart"]')?.addEventListener('click', () => this.openForm(null, rerender));
    document.querySelectorAll('[data-edit-cart]').forEach((button) => button.addEventListener('click', () => this.openForm(button.dataset.editCart, rerender)));
    document.querySelectorAll('[data-view-cart]').forEach((button) => button.addEventListener('click', () => this.openDetails(button.dataset.viewCart)));
  }
  openForm(id, rerender) {
    const cart = id ? this.cartService.getById(id) : null;
    Modal.open({ title: cart ? `Editar ${cart.code}` : 'Cadastrar carrinho', confirmLabel: cart ? 'Salvar alterações' : 'Cadastrar carrinho', content: `<form id="cart-form" class="form-grid"><div class="field"><label for="cart-code">Código</label><input class="input" id="cart-code" name="code" value="${cart?.code ?? ''}" placeholder="CAR-04" required></div><div class="field"><label for="cart-name">Nome</label><input class="input" id="cart-name" name="name" value="${cart?.name ?? ''}" placeholder="Carrinho de Notebooks B" required></div><div class="field"><label for="cart-type">Tipo</label><select class="select" id="cart-type" name="type"><option ${cart?.type === 'Notebooks' ? 'selected' : ''}>Notebooks</option><option ${cart?.type === 'Tablets' ? 'selected' : ''}>Tablets</option><option ${cart?.type === 'Misto' ? 'selected' : ''}>Misto</option></select></div><div class="field"><label for="cart-capacity">Capacidade</label><input class="input" id="cart-capacity" name="capacity" type="number" min="1" value="${cart?.capacity ?? 20}" required></div><div class="field"><label for="cart-location">Localização</label><input class="input" id="cart-location" name="location" value="${cart?.location ?? ''}" placeholder="Sala de tecnologia" required></div><div class="field"><label for="cart-status">Status</label><select class="select" id="cart-status" name="status"><option value="available" ${cart?.status === 'available' ? 'selected' : ''}>Disponível</option><option value="in-use" ${cart?.status === 'in-use' ? 'selected' : ''}>Em uso</option><option value="maintenance" ${cart?.status === 'maintenance' ? 'selected' : ''}>Manutenção</option></select></div></form>`, onConfirm: (modal) => { const form = modal.querySelector('#cart-form'); if (!form.reportValidity()) return false; const data = Object.fromEntries(new FormData(form)); data.capacity = Number(data.capacity); if (cart) this.cartService.update(cart.id, data); else this.cartService.create(data); Toast.show(cart ? 'Carrinho atualizado com sucesso.' : 'Carrinho cadastrado com sucesso.'); rerender(); return true; } });
  }
  openDetails(id) {
    const cart = this.cartService.getById(id); const items = this.equipmentService.list().filter((item) => item.cartId === id);
    Modal.open({ title: `${cart.code} · ${cart.name}`, cancelLabel: 'Fechar', content: `<div class="stack"><div class="summary-row"><span>Equipamentos alocados</span><strong>${items.length} de ${cart.capacity}</strong></div>${items.length ? `<ul role="list" class="detail-equipment-list">${items.map((item) => `<li>${icon(item.type === 'Tablet' ? 'tablet' : 'laptop')}<span><strong>${item.code}</strong><small>${item.brand} ${item.model}</small></span>${Badge(item.status)}</li>`).join('')}</ul>` : '<div class="inline-empty">Nenhum equipamento alocado neste carrinho.</div>'}</div>` });
  }
}
