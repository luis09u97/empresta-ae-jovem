import { icon } from './Icon.js';
import { escapeHtml } from '../utils/helpers.js';

const titles = {
  dashboard: ['Início', 'Visão geral do dia'],
  'new-loan': ['Novo empréstimo', 'Retire equipamentos em poucos passos'],
  returns: ['Devolver equipamentos', 'Registre a devolução com segurança'],
  loans: ['Empréstimos', 'Acompanhe os equipamentos em uso'],
  history: ['Histórico', 'Consulte as movimentações registradas'],
  problems: ['Problemas', 'Informe defeitos e acompanhe soluções'],
  feedback: ['Feedback', 'Avalie o projeto Empresta Aê'],
  manual: ['Manual', 'Aprenda a usar o sistema'],
  about: ['Sobre nós', 'Conheça a equipe por trás do projeto'],
  terms: ['Termos de Uso', 'Regras de utilização do Empresta Aê'],
  equipment: ['Equipamentos', 'Notebooks e tablets da escola'],
  teachers: ['Professores', 'Acesso e situação dos professores'],
  rooms: ['Salas', 'Ambientes disponíveis para uso'],
  carts: ['Carrinhos', 'Organização dos equipamentos'],
  maintenance: ['Manutenção', 'Ocorrências e reparos'],
  settings: ['Configurações', 'Preferências do sistema'],
};

export const Header = ({ user, activeRoute }) => {
  const [title, subtitle] = titles[activeRoute] ?? titles.dashboard;
  return `
    <header class="topbar">
      <div class="topbar__title">
        <button class="icon-button topbar__menu" type="button" data-action="toggle-menu" aria-label="Abrir menu" aria-controls="sidebar" aria-expanded="false">${icon('menu')}</button>
        <div class="topbar-route-title"><p>Início / ${title}</p><h1>${title}</h1><span>${subtitle}</span></div>
        <form class="topbar-search" role="search" onsubmit="return false">
          ${icon('search')}
          <label class="visually-hidden" for="global-search">Pesquisar</label>
          <input id="global-search" type="search" placeholder="Pesquisar equipamentos, salas ou professores..." autocomplete="off">
        </form>
      </div>
      <div class="topbar__actions">
        <div class="role-switch" aria-label="Perfil de demonstração">
          <span>Visualizar como</span>
          <div class="segmented-control">
            <button type="button" data-role="teacher" aria-pressed="${user.role === 'teacher'}">Professor</button>
            <button type="button" data-role="admin" aria-pressed="${user.role === 'admin'}">Administrador</button>
          </div>
        </div>
        <button class="icon-button notification-button has-tooltip" type="button" data-action="reminder" aria-label="Notificações" data-tooltip="Notificações">
          ${icon('bell')}<span class="notification-dot" aria-hidden="true"></span>
        </button>
        <button class="button button--secondary help-button has-tooltip" type="button" data-route="manual" data-tooltip="Como usar">${icon('help')}<span>Como usar</span></button>
        <div class="topbar__user"><span class="avatar avatar--small" aria-hidden="true">${user.name.split(' ').slice(0, 2).map((part) => part[0]).join('')}</span><span><strong>${escapeHtml(user.name)}</strong><small>${user.role === 'admin' ? 'Administrador' : 'Professor'}</small></span>${icon('chevronRight', { size: 16 })}</div>
      </div>
    </header>`;
};
