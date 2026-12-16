// The release snapshot in releases.json (written by scripts/release-data.mjs) and
// what the site makes of it: the Worker serves files from it, the pages show
// versions, sizes, SHA-256 and stars from it.
import snapshot from './releases.json';

export const OWNER = 'openweir';
export type RepoName = 'app-native' | 'openwrt';
export const REPOS: RepoName[] = ['app-native', 'openwrt'];

export interface Asset { id: number; name: string; size: number; sha256: string | null; updated: string }
export interface Release { tag: string; version: string; prerelease: boolean; published: string; page: string; assets: Asset[] }
export interface Repo { stars: number; releases: Release[] }

export const data = snapshot as Record<RepoName, Repo>;

/** The file named without its version, e.g. OpenWeir-1.1.0-macos-arm64.dmg → OpenWeir-macos-arm64.dmg. */
export function stableName(name: string, version: string): string {
  const v = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return name.replace(new RegExp(`[-_]${v}(?:-r?\\d+)?(?=[-_.])`), '');
}

/** The newest full release that has a file of this stable name. */
export function newest(repo: RepoName, stable: string) {
  for (const release of data[repo].releases) {
    if (release.prerelease) continue;
    const asset = release.assets.find((a) => stableName(a.name, release.version) === stable);
    if (asset) return { release, asset };
  }
  return null;
}

export interface FileInfo { name: string; version: string; size: number; sha256: string | null; href: string }
export interface RepoInfo {
  stars: number;
  repository: string;
  release?: { tag: string; version: string; published: string; notes: string };
  files: Record<string, FileInfo>;
}
export type Releases = Record<RepoName, RepoInfo>;

/** Every file by stable name, each from the newest release that has it. */
export function summary(): Releases {
  const out = {} as Releases;
  for (const repo of REPOS) {
    const { stars, releases } = data[repo];
    const files: Record<string, FileInfo> = {};
    for (const release of releases) {
      if (release.prerelease) continue;
      for (const asset of release.assets) {
        const key = stableName(asset.name, release.version);
        files[key] ??= {
          name: asset.name,
          version: release.version,
          size: asset.size,
          sha256: asset.sha256,
          href: `/dl/${repo}/${release.tag}/${asset.name}`,
        };
      }
    }
    const latest = releases.find((r) => !r.prerelease);
    out[repo] = {
      stars,
      repository: `https://github.com/${OWNER}/${repo}`,
      release: latest && { tag: latest.tag, version: latest.version, published: latest.published, notes: latest.page },
      files,
    };
  }
  return out;
}

export function compact(n: number, lang: string): string {
  return new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 }).format(n);
}
