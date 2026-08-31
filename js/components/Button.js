import { icon } from './Icon.js';

export const Button = ({ label, iconName = '', variant = 'primary', type = 'button', className = '', attributes = '' }) => `
  <button class="button button--${variant} ${className}" type="${type}" ${attributes}>
    ${iconName ? icon(iconName) : ''}<span>${label}</span>
  </button>`;
