import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';

export class CartView {
  render({ carts }) {
    return `
      <div class="page-header"><div><p class="eyebrow">Organização e transporte</p><h2>Carrinhos</h2><p>Controle a capacidade e a localização dos carrinhos.</p></div><button class="button button--primary" type="button" data-action="add-cart">${icon('plus')}<span>Cadastrar carrinho</span></button></div>
      <section class="management-summary"><article><span>${icon('cart')}</span><div><strong>${carts.length}</strong><small>Carrinhos cadastrados</small></div></article><article><span>${icon('laptop')}</span><div><strong>${carts.reduce((sum, cart) => sum + cart.equipmentCount, 0)}</strong><small>Equipamentos alocados</small></div></article><article><span>${icon('check')}</span><div><strong>${carts.filter((cart) => cart.status === 'available').length}</strong><small>Disponíveis agora</small></div></article></section>
      <section class="management-grid management-grid--carts">${carts.map((cart) => `<article class="cart-card card"><div class="cart-card__header"><span class="cart-card__icon">${icon('cart', { size: 25 })}</span><div><small>${cart.code}</small><h3>${cart.name}</h3></div>${Badge(cart.status)}</div><dl class="cart-card__details"><div><dt>Tipo</dt><dd>${cart.type}</dd></div><div><dt>Localização</dt><dd>${cart.location}</dd></div><div><dt>Capacidade</dt><dd>${cart.capacity} itens</dd></div><div><dt>Alocados</dt><dd>${cart.equipmentCount} itens</dd></div></dl><div class="capacity-meter"><div><span style="width:${Math.min(100, (cart.equipmentCount / cart.capacity) * 100)}%"></span></div><small>${Math.max(0, cart.capacity - cart.equipmentCount)} espaços livres</small></div><footer><button class="button button--secondary" type="button" data-view-cart="${cart.id}">${icon('eye')}<span>Ver equipamentos</span></button><button class="button button--ghost" type="button" data-edit-cart="${cart.id}">${icon('edit')}<span>Editar</span></button></footer></article>`).join('')}</section>`;
  }
}
