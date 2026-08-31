import { icon } from './Icon.js';
import { Button } from './Button.js';

export const EmptyState = ({ iconName = 'clipboard', title, description, actionLabel = '', actionRoute = '' }) => `
  <div class="empty-state">
    <div class="empty-state__icon">${icon(iconName, { size: 30 })}</div>
    <h2>${title}</h2>
    <p>${description}</p>
    ${actionLabel ? Button({ label: actionLabel, iconName: 'plus', attributes: `data-route="${actionRoute}"` }) : ''}
  </div>`;
