// Release data from the site's own /dl/releases.json (versions, sizes, SHA-256, stars),
// fetched once per page however many parts of the page ask for it.

export interface FileInfo { name: string; version: string; size: number; sha256: string | null; href: string }
export interface RepoInfo {
  stars: number;
  repository: string;
  release?: { tag: string; version: string; published: string; notes: string };
  files: Record<string, FileInfo>;
}
export type Releases = Record<'app-native' | 'openwrt', RepoInfo>;

let pending: Promise<Releases | null> | null = null;

export function releases(): Promise<Releases | null> {
  pending ??= fetch('/dl/releases.json')
    .then((r) => (r.ok ? (r.json() as Promise<Releases>) : null))
    .catch(() => null);
  return pending;
}

export function compact(n: number, lang: string): string {
  return new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}

/** Fill every [data-stars="<repo>"] with that repository's star count, once there is one. */
export async function showStars(lang: string) {
  const els = document.querySelectorAll<HTMLElement>('[data-stars]');
  if (!els.length) return;
  const data = await releases();
  if (!data) return;
  for (const el of els) {
    const n = data[el.dataset.stars as keyof Releases]?.stars ?? 0;
    if (n < 1) continue;
    el.textContent = compact(n, lang);
    el.hidden = false;
  }
}
