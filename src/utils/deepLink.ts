/**
 * Build a full shareable HashRouter URL (e.g. https://uika.cc/#/goods?item=gsc-nendoroid-doloris)
 * and copy it to the user's clipboard.
 */
export function buildShareHashUrl(routeWithQuery: string): string {
  const normalized = routeWithQuery.startsWith('/') ? routeWithQuery : `/${routeWithQuery}`;
  if (typeof window === 'undefined') return `#${normalized}`;
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#${normalized}`;
}

export async function copyDeepLink(routeWithQuery: string): Promise<boolean> {
  const url = buildShareHashUrl(routeWithQuery);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}
