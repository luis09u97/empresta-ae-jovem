export const Card = ({ content, title = '', subtitle = '', className = '', attributes = '' }) => `
  <section class="card ${className}" ${attributes}>
    ${title ? `<header class="card__header"><div><h2 class="card__title">${title}</h2>${subtitle ? `<p class="card__subtitle">${subtitle}</p>` : ''}</div></header>` : ''}
    <div class="card__content">${content}</div>
  </section>`;
