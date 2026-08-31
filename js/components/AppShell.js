import { Sidebar } from './Sidebar.js';
import { Header } from './Header.js';

export const AppShell = ({ user, activeRoute, content }) => `
  <div class="app-shell">
    ${Sidebar({ user, activeRoute })}
    <button class="sidebar-overlay" type="button" data-action="toggle-menu" aria-label="Fechar menu"></button>
    <div class="app-frame">
      ${Header({ user, activeRoute })}
      <main id="main-content" class="main-content" tabindex="-1">
        <div class="page-enter">${content}</div>
      </main>
      <footer class="app-footer"><span>Empresta Aê</span><span>Dados salvos neste dispositivo</span></footer>
    </div>
  </div>`;
