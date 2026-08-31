import { statusLabel } from '../utils/formatters.js';

export const Badge = (status, label = statusLabel(status)) => `<span class="badge badge--${status}"><span class="badge__dot" aria-hidden="true"></span>${label}</span>`;
