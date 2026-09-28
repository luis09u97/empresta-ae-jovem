export const ROLES = Object.freeze({ TEACHER: 'teacher', ADMIN: 'admin' });

export const EQUIPMENT_STATUS = Object.freeze({
  AVAILABLE: 'available',
  IN_USE: 'in-use',
  MAINTENANCE: 'maintenance',
});

export const LOAN_STATUS = Object.freeze({
  ACTIVE: 'active',
  PENDING: 'pending',
  RETURNED: 'returned',
});

export const ROUTES = Object.freeze({
  LOGIN: 'login',
  DASHBOARD: 'dashboard',
  NEW_LOAN: 'new-loan',
  RETURNS: 'returns',
  LOANS: 'loans',
  HISTORY: 'history',
  PROBLEMS: 'problems',
  FEEDBACK: 'feedback',
  MANUAL: 'manual',
  ABOUT: 'about',
  TERMS: 'terms',
  EQUIPMENT: 'equipment',
  TEACHERS: 'teachers',
  ROOMS: 'rooms',
  CARTS: 'carts',
  MAINTENANCE: 'maintenance',
  SETTINGS: 'settings',
});

export const STORAGE_KEYS = Object.freeze({
  DATABASE: 'empresta-ae:database:v1',
  SESSION: 'empresta-ae:session:v1',
  TUTORIAL: 'empresta-ae:tutorial:v1',
});
