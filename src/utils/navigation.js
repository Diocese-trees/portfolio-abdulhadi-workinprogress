import { WHEN_DATA } from '../data/portfolio-registry.js';

export const HASH_TO_ROUTE = {
  '#CAMPAIGN': { stage: 'page', page: 'CAMPAIGN' },
  '#WHEN': { stage: 'page', page: 'CAMPAIGN' },
  '#OPERATOR': { stage: 'page', page: 'OPERATOR' },
  '#WHO': { stage: 'page', page: 'OPERATOR' },
  '#MISSIONS': { stage: 'page', page: 'MISSIONS' },
  '#INTEL': { stage: 'page', page: 'INTEL' },
  '#COMMS': { stage: 'page', page: 'COMMS' },
  '#WHERE': { stage: 'page', page: 'COMMS' },
  '#HOW': { stage: 'page', page: 'COMMS' },
  '#SETTINGS': { stage: 'page', page: 'SETTINGS' },
  '#MENU': { stage: 'menu', page: 'CAMPAIGN' },
  '#HUB': { stage: 'menu', page: 'CAMPAIGN' },
};

export const ALL_CATALOG_ITEMS = [
  ...(WHEN_DATA.currentProjects || []),
  ...(WHEN_DATA.pastProjects || []),
  ...(WHEN_DATA.achievements || []).map((a) => ({ ...a, isAchievement: true })),
  ...(WHEN_DATA.targetBrands || []),
];

export function findCatalogItem(id) {
  if (!id || typeof id !== 'string') return null;
  return ALL_CATALOG_ITEMS.find((item) => item.id === id) || null;
}

export function parseAppHash(rawHash = '') {
  const safe = typeof rawHash === 'string' ? rawHash.trim() : '';
  const qIdx = safe.indexOf('?');
  const pathPart = (qIdx >= 0 ? safe.slice(0, qIdx) : safe).toUpperCase();
  const queryPart = qIdx >= 0 ? safe.slice(qIdx + 1) : '';
  const params = new URLSearchParams(queryPart);
  const itemId = params.get('item') || '';
  const route = HASH_TO_ROUTE[pathPart];

  if (!route) {
    return { matched: false, stage: 'doors', page: 'CAMPAIGN', itemId };
  }
  return { matched: true, stage: route.stage, page: route.page, itemId };
}

export function runViewTransition(updateFn) {
  const reduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof document !== 'undefined' && typeof document.startViewTransition === 'function') {
    document.startViewTransition(updateFn);
  } else {
    updateFn();
  }
}
