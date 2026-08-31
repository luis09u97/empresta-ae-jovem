const dateTime = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
const dateOnly = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short' });
const timeOnly = new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' });

export const formatDateTime = (value) => value ? dateTime.format(new Date(value)) : '—';
export const formatDate = (value) => value ? dateOnly.format(new Date(value)) : '—';
export const formatTime = (value) => value ? timeOnly.format(new Date(value)) : '—';
export const formatNumber = (value) => new Intl.NumberFormat('pt-BR').format(value ?? 0);

export const statusLabel = (status) => ({
  available: 'Disponível',
  'in-use': 'Em uso',
  maintenance: 'Manutenção',
  active: 'Em uso',
  pending: 'Pendente',
  returned: 'Devolvido',
  open: 'Aberta',
  resolved: 'Resolvida',
  blocked: 'Bloqueado',
  enabled: 'Ativo',
  unavailable: 'Indisponível',
}[status] ?? status);
