const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Normalizes public asset/PDF paths (e.g. '/assets/...', './docs/...')
 * so they resolve cleanly on Localhost/Vercel ('') and GitHub Pages ('/portfolio-abdulhadi-workinprogress').
 */
export function withBasePath(src) {
  if (!src || typeof src !== 'string') return '';
  if (/^(https?:|mailto:|tel:|data:|blob:)/i.test(src)) return src;
  const clean = src.replace(/^\.?\//, '/');
  if (BASE_PATH && clean.startsWith(`${BASE_PATH}/`)) return clean;
  return `${BASE_PATH}${clean}`;
}
