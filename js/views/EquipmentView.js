import { icon } from '../components/Icon.js';
import { Badge } from '../components/Badge.js';
import { QRCode } from '../components/QRCode.js';

export class EquipmentView {
  render({ equipment, filters }) {
    const statusFilters = [['all', 'Todos'], ['available', 'Disponíveis'], ['in-use', 'Em uso'], ['maintenance', 'Manutenção']];
    return `
      <div class="page-header"><div><p class="eyebrow">Patrimônio escolar</p><h2>Equipamentos</h2><p>Cadastre e acompanhe notebooks e tablets.</p></div><button class="button button--primary" type="button" data-action="add-equipment">${icon('plus')}<span>Cadastrar equipamento</span></button></div>
      <section class="filter-bar card">
        <div class="filter-bar__search"><label class="visually-hidden" for="equipment-search">Pesquisar equipamento</label>${icon('search')}<input id="equipment-search" type="search" placeholder="Pesquisar equipamento…" value="${filters.search}"></div>
        <div class="period-filter" aria-label="Filtrar status">${statusFilters.map(([value, label]) => `<button type="button" data-equipment-status="${value}" aria-pressed="${filters.status === value}">${label}</button>`).join('')}</div>
        <select class="select filter-select" id="equipment-type" aria-label="Filtrar por tipo"><option value="all">Todos os tipos</option><option value="notebook" ${filters.type === 'notebook' ? 'selected' : ''}>Notebooks</option><option value="tablet" ${filters.type === 'tablet' ? 'selected' : ''}>Tablets</option></select>
      </section>
      <section class="card data-card"><div class="data-card__header"><div><h2>${equipment.length} equipamentos</h2><p>Dados atualizados automaticamente após empréstimos e devoluções.</p></div></div><div class="table-scroll"><table class="data-table"><thead><tr><th>Código</th><th>Tipo</th><th>Marca e modelo</th><th>Patrimônio</th><th>Status</th><th>Sala atual</th><th>QR Code</th><th><span class="visually-hidden">Ações</span></th></tr></thead><tbody>
        ${equipment.length ? equipment.map((item) => `<tr><td data-label="Código"><strong>${item.code}</strong></td><td data-label="Tipo">${icon(item.type === 'Tablet' ? 'tablet' : 'laptop')} ${item.type}</td><td data-label="Modelo"><strong>${item.brand}</strong><small>${item.model}</small></td><td data-label="Patrimônio">${item.assetNumber}</td><td data-label="Status">${Badge(item.status)}</td><td data-label="Sala atual">${item.roomName ?? '—'}</td><td data-label="QR Code">${QRCode(item.code)}</td><td><div class="table-actions"><button class="icon-button" type="button" data-view-equipment="${item.id}" aria-label="Ver detalhes de ${item.code}">${icon('eye')}</button><button class="icon-button" type="button" data-edit-equipment="${item.id}" aria-label="Editar ${item.code}">${icon('edit')}</button></div></td></tr>`).join('') : `<tr><td colspan="8"><div class="table-empty">${icon('search')}<strong>Nenhum equipamento encontrado</strong><span>Altere os filtros ou cadastre um novo item.</span></div></td></tr>`}
      </tbody></table></div></section>`;
  }
}
