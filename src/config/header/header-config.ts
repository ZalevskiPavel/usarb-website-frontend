import { navigationData, NavItem } from './nav-bar-config';

export const HEADER_CONFIG = {
  /* Ниже меню бургер */
  mobileBreakpoint: 1260,
  miniMobileBreakpoint:410,
  /* Сколько колонок показывать */
  columns: [
    { minWidth: 992, columns: 3 },
    { minWidth: 768, columns: 1 },
    { minWidth: 0, columns: 1 },
  ],
};

export function resolveColumns(width: number | null): number {
  if (width === null) return HEADER_CONFIG.columns[0].columns;
  return HEADER_CONFIG.columns.find((c) => width >= c.minWidth)?.columns ?? 1;
}

export const MOBILE_ROOT: NavItem = {
  id: '__mobile-root',
  i18nKey: 'menu',
  children: navigationData,
};