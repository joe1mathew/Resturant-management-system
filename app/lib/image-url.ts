/** Convert supported Google Drive share links to a browser-loadable image URL. */
export function normalizeImageUrl(value: unknown): string {
  const raw = String(value ?? '').trim();
  if (!raw) return '';

  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return '';
    if (url.hostname === 'drive.google.com' || url.hostname === 'www.drive.google.com') {
      const fileId = /\/file\/d\/([^/]+)/.exec(url.pathname)?.[1] || url.searchParams.get('id');
      if (!fileId) return '';
      return `https://drive.google.com/uc?export=view&id=${encodeURIComponent(fileId)}`;
    }
    return raw;
  } catch {
    return '';
  }
}
