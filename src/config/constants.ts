export const APP_NAME = import.meta.env.VITE_APP_NAME || 'CadastraMobi - Painel da Prefeitura';
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || '1.0.0';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  USERS: '/users',
  USER_DETAIL: '/users/:id',
  VEHICLES: '/vehicles',
  VEHICLE_DETAIL: '/vehicles/:id',
  CERTIFICATES: '/certificates',
  COURSE_MANAGEMENT: '/course-management',
  QUESTIONS: '/questions',
  REPORTS: '/reports',
  SETTINGS: '/settings',
} as const;

export const PAGE_SIZE = 20;
