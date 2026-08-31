import { Modal } from './Modal.js';

export const ConfirmDialog = ({ title, message, confirmLabel = 'Confirmar', variant = 'default', onConfirm }) => Modal.open({
  title,
  content: `<p>${message}</p>`,
  confirmLabel,
  variant,
  onConfirm,
});
