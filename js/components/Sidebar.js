import { icon } from './Icon.js';
import { escapeHtml } from '../utils/helpers.js';

const teacherNavigation = [
  ['dashboard', 'home', 'Início'],
  ['new-loan', 'plus', 'Novo empréstimo'],
  ['returns', 'return', 'Devolver'],
  ['loans', 'laptop', 'Meus empréstimos'],
  ['history', 'history', 'Histórico'],
  ['problems', 'warning', 'Problemas'],
];

const adminNavigation = [
  ['dashboard', 'home', 'Início'],
  ['loans', 'clipboard', 'Empréstimos'],
  ['returns', 'return', 'Devoluções'],
  ['teachers', 'users', 'Professores'],
  ['equipment', 'laptop', 'Equipamentos'],
  ['carts', 'cart', 'Carrinhos'],
  ['rooms', 'room', 'Salas'],
  ['maintenance', 'maintenance', 'Manutenção'],
  ['history', 'history', 'Histórico geral'],
  ['settings', 'settings', 'Configurações'],
];

export const getNavigation = (role) => role === 'admin' ? adminNavigation : teacherNavigation;

export const Sidebar = ({ user, activeRoute }) => {
  const navigation = getNavigation(user.role);
  return `
    <aside class="sidebar" id="sidebar" aria-label="Menu principal">
      <div class="brand" aria-label="Empresta Aê">
        <span class="brand__mark">${icon('laptop', { size: 25 })}</span>
        <span><strong>Empresta Aê</strong><small>Controle de equipamentos</small></span>
      </div>
      <nav class="sidebar__nav">
        <p class="sidebar__label">Menu principal</p>
        <ul role="list">
          ${navigation.map(([route, iconName, label]) => `
            <li><button class="nav-link" type="button" data-route="${route}" ${route === activeRoute ? 'aria-current="page"' : ''}>
              ${icon(iconName)}<span>${label}</span>
            </button></li>`).join('')}
        </ul>
      </nav>
      <div class="sidebar__footer">
        <div class="sidebar-role-switch">
          <span>Modo de demonstração</span>
          <div class="segmented-control">
            <button type="button" data-role="teacher" aria-pressed="${user.role === 'teacher'}">Professor</button>
            <button type="button" data-role="admin" aria-pressed="${user.role === 'admin'}">Administrador</button>
          </div>
        </div>
        <div class="user-summary">
          <span class="avatar" aria-hidden="true">${user.name.split(' ').slice(0, 2).map((part) => part[0]).join('')}</span>
          <span class="user-summary__text"><strong>${escapeHtml(user.name)}</strong><small>${user.role === 'admin' ? 'Administrador' : 'Professor'}</small></span>
        </div>
        <button class="nav-link nav-link--logout" type="button" data-action="logout">${icon('logout')}<span>Sair</span></button>
      </div>
    </aside>`;
};
