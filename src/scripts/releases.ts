// Release data the page was built with (versions, sizes, SHA-256), embedded as #release-data.
import type { Releases } from '../data/releases';

export type { Releases, FileInfo } from '../data/releases';

export function releases(): Releases | null {
  const el = document.getElementById('release-data');
  return el?.textContent ? (JSON.parse(el.textContent) as Releases) : null;
}
