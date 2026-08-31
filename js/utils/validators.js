export const normalizeEquipmentCode = (value = '') => value.trim().toUpperCase();
export const isValidEmailOrUsername = (value = '') => value.trim().length >= 3;
export const isValidPassword = (value = '') => value.length >= 4;

export const validateRequired = (value, label) => {
  if (String(value ?? '').trim()) return '';
  return `Informe ${label.toLowerCase()}.`;
};
