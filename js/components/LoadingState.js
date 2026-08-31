export const LoadingState = ({ rows = 3 } = {}) => `
  <div class="skeleton-list" role="status" aria-label="Carregando conteúdo">
    ${Array.from({ length: rows }, () => '<div class="skeleton-card"><span></span><span></span><span></span></div>').join('')}
  </div>`;
