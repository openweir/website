/// <reference types="@cloudflare/workers-types" />
// The site's static files, plus /dl/: release files of OpenWeir's public
// repositories served from openweir.org through Cloudflare's cache.
//
//   /dl/releases.json                 versions, sizes, SHA-256 and stars for the download page
//   /dl/<repo>/latest/<file>          302 to the newest release that has <file>, named without its version
//   /dl/<repo>/<tag>/<file>           the file itself, from the edge cache once fetched

interface Env {
  ASSETS: Fetcher;
  /** Optional GitHub token for the API's higher rate limit; needs no permissions. */
  GITHUB_TOKEN?: string;
  /** Set on the preview environment: every response gets noindex. */
  PREVIEW?: string;
}

const OWNER = 'openweir';
const REPOS = new Set(['app-native', 'openwrt']);
const META_FRESH = 300;
const META_KEEP = 7 * 86400;
// The Cache API refuses objects over 512 MB; larger files stream from GitHub every time.
const CACHE_LIMIT = 500 * 1024 * 1024;

interface Asset {
  id: number;
  name: string;
  size: number;
  sha256: string | null;
  updated: string;
  url: string;
}
interface Release {
  tag: string;
  version: string;
  prerelease: boolean;
  published: string;
  page: string;
  assets: Asset[];
}
interface Repo {
  stars: number;
  releases: Release[];
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    let response = url.pathname === '/dl' || url.pathname.startsWith('/dl/')
      ? await download(request, url, env, ctx)
      : await env.ASSETS.fetch(request);
    if (env.PREVIEW) {
      response = new Response(response.body, response);
      response.headers.set('x-robots-tag', 'noindex, nofollow');
    }
    return response;
  },
} satisfies ExportedHandler<Env>;

async function download(request: Request, url: URL, env: Env, ctx: ExecutionContext): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response('Method not allowed\n', { status: 405, headers: { allow: 'GET, HEAD' } });
  }
  const parts = url.pathname.split('/').slice(2);
  if (parts.length === 0 || (parts.length === 1 && parts[0] === '')) {
    return redirect('/download/', 301);
  }
  if (parts.length === 1 && parts[0] === 'releases.json') {
    return summary(url, env, ctx);
  }
  if (parts.length !== 3) return notFound(request, env);
  const [repo, tag, name] = parts;
  if (!REPOS.has(repo) || !/^[A-Za-z0-9._+-]+$/.test(name)) return notFound(request, env);

  const versioned = /^v\d+(\.\d+){1,3}$/.test(tag);
  if (tag !== 'latest' && !versioned) return notFound(request, env);
  // Without release data the file still comes from GitHub itself.
  const github = `https://github.com/${OWNER}/${repo}/releases/${versioned ? `download/${tag}/${name}` : 'latest'}`;

  let data: Repo;
  try {
    data = await repoData(repo, url, env, ctx);
  } catch (e) {
    console.error(String(e));
    return fallback(github);
  }

  if (tag === 'latest') {
    const found = newest(data.releases, name);
    if (!found) return notFound(request, env);
    return redirect(`/dl/${repo}/${found.release.tag}/${found.asset.name}`, 302);
  }

  let release = data.releases.find((r) => r.tag === tag);
  if (!release) {
    try {
      release = await olderRelease(repo, tag, url, env, ctx);
    } catch (e) {
      console.error(String(e));
      return fallback(github);
    }
  }
  const asset = release?.assets.find((a) => a.name === name);
  if (!release || !asset) return notFound(request, env);
  return serve(request, url, release, repo, asset, ctx);
}

/** The file named without its version, e.g. OpenWeir-1.1.0-macos-arm64.dmg → OpenWeir-macos-arm64.dmg. */
function stableName(name: string, version: string): string {
  const v = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return name.replace(new RegExp(`[-_]${v}(?:-r?\\d+)?(?=[-_.])`), '');
}

function newest(releases: Release[], stable: string) {
  for (const release of releases) {
    if (release.prerelease) continue;
    const asset = release.assets.find((a) => stableName(a.name, release.version) === stable);
    if (asset) return { release, asset };
  }
  return null;
}

async function summary(url: URL, env: Env, ctx: ExecutionContext): Promise<Response> {
  const out: Record<string, unknown> = {};
  try {
    for (const repo of REPOS) {
      const data = await repoData(repo, url, env, ctx);
      const latest = data.releases.find((r) => !r.prerelease);
      const files: Record<string, unknown> = {};
      for (const release of data.releases) {
        if (release.prerelease) continue;
        for (const asset of release.assets) {
          const key = stableName(asset.name, release.version);
          if (key in files) continue;
          files[key] = {
            name: asset.name,
            version: release.version,
            size: asset.size,
            sha256: asset.sha256,
            href: `/dl/${repo}/${release.tag}/${asset.name}`,
          };
        }
      }
      out[repo] = {
        stars: data.stars,
        repository: `https://github.com/${OWNER}/${repo}`,
        release: latest && { tag: latest.tag, version: latest.version, published: latest.published, notes: latest.page },
        files,
      };
    }
  } catch (e) {
    console.error(String(e));
    return unavailable();
  }
  return new Response(JSON.stringify(out), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300',
      'x-content-type-options': 'nosniff',
    },
  });
}

// GitHub metadata, kept in the edge cache: fresh for META_FRESH seconds, then
// served stale while it refreshes, and kept for META_KEEP in case GitHub fails.
const memo = new Map<string, { at: number; value: unknown }>();

async function cachedJson<T>(key: string, url: URL, ctx: ExecutionContext, load: () => Promise<T>): Promise<T> {
  const inMemory = memo.get(key);
  if (inMemory && Date.now() - inMemory.at < 60_000) return inMemory.value as T;

  const cache = caches.default;
  const request = new Request(`${url.origin}/dl/.meta/${key}`);
  const refresh = async () => {
    const value = await load();
    memo.set(key, { at: Date.now(), value });
    await cache.put(request, new Response(JSON.stringify(value), {
      headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${META_KEEP}`, 'x-fetched': String(Date.now()) },
    }));
    return value;
  };

  const hit = await cache.match(request);
  if (!hit) return refresh();
  const value = (await hit.json()) as T;
  const age = Date.now() - Number(hit.headers.get('x-fetched') ?? 0);
  if (age > META_FRESH * 1000) ctx.waitUntil(refresh().catch((e) => console.error(String(e))));
  memo.set(key, { at: Date.now() - age, value });
  return value;
}

function repoData(repo: string, url: URL, env: Env, ctx: ExecutionContext): Promise<Repo> {
  return cachedJson(repo, url, ctx, async () => {
    const [info, list] = await Promise.all([
      github<{ stargazers_count: number }>(`/repos/${OWNER}/${repo}`, env),
      github<GitHubRelease[]>(`/repos/${OWNER}/${repo}/releases?per_page=20`, env),
    ]);
    return { stars: info.stargazers_count, releases: list.filter((r) => !r.draft).map((r) => toRelease(repo, r)) };
  });
}

async function olderRelease(repo: string, tag: string, url: URL, env: Env, ctx: ExecutionContext): Promise<Release | undefined> {
  const found = await cachedJson(`${repo}/${tag}`, url, ctx, async () => {
    try {
      const r = await github<GitHubRelease>(`/repos/${OWNER}/${repo}/releases/tags/${tag}`, env);
      return r.draft ? null : toRelease(repo, r);
    } catch (e) {
      if (e instanceof GitHubError && e.status === 404) return null;
      throw e;
    }
  });
  return found ?? undefined;
}

interface GitHubRelease {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  html_url: string;
  assets: { id: number; name: string; size: number; state: string; digest?: string | null; updated_at: string; browser_download_url: string }[];
}

function toRelease(repo: string, r: GitHubRelease): Release {
  const prefix = `https://github.com/${OWNER}/${repo}/releases/download/`;
  return {
    tag: r.tag_name,
    version: r.tag_name.replace(/^v/, ''),
    prerelease: r.prerelease,
    published: r.published_at,
    page: r.html_url,
    assets: r.assets
      .filter((a) => a.state === 'uploaded' && a.browser_download_url.startsWith(prefix))
      .map((a) => ({
        id: a.id,
        name: a.name,
        size: a.size,
        sha256: a.digest?.startsWith('sha256:') ? a.digest.slice(7) : null,
        updated: a.updated_at,
        url: a.browser_download_url,
      })),
  };
}

class GitHubError extends Error {
  constructor(readonly status: number, path: string, remaining: string | null) {
    super(`GitHub ${path}: ${status}${remaining === null ? '' : `, ${remaining} requests left`}`);
  }
}

async function github<T>(path: string, env: Env): Promise<T> {
  const headers: Record<string, string> = {
    accept: 'application/vnd.github+json',
    'user-agent': 'openweir.org',
    'x-github-api-version': '2022-11-28',
  };
  if (env.GITHUB_TOKEN) headers.authorization = `Bearer ${env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) throw new GitHubError(response.status, path, response.headers.get('x-ratelimit-remaining'));
  return response.json<T>();
}

function contentType(repo: string, name: string): string {
  const ext = name.slice(name.lastIndexOf('.') + 1).toLowerCase();
  if (repo === 'app-native' && ext === 'apk') return 'application/vnd.android.package-archive';
  const types: Record<string, string> = {
    dmg: 'application/x-apple-diskimage',
    msi: 'application/x-msi',
    deb: 'application/vnd.debian.binary-package',
    rpm: 'application/x-rpm',
    zip: 'application/zip',
    gz: 'application/gzip',
    json: 'application/json',
    sig: 'text/plain; charset=utf-8',
  };
  if (name === 'SHA256SUMS') return 'text/plain; charset=utf-8';
  return types[ext] ?? 'application/octet-stream';
}

async function serve(request: Request, url: URL, release: Release, repo: string, asset: Asset, ctx: ExecutionContext): Promise<Response> {
  const inline = asset.name === 'SHA256SUMS' || /\.(json|sig)$/.test(asset.name);
  const headers: Record<string, string> = {
    'content-type': contentType(repo, asset.name),
    'content-disposition': `${inline ? 'inline' : 'attachment'}; filename="${asset.name}"`,
    'cache-control': 'public, max-age=31536000, immutable',
    'last-modified': new Date(asset.updated).toUTCString(),
    'accept-ranges': 'bytes',
    'x-content-type-options': 'nosniff',
  };
  if (asset.sha256) headers.etag = `"${asset.sha256}"`;

  const cacheable = asset.size <= CACHE_LIMIT;
  const key = `${url.origin}/dl/.files/${repo}/${release.tag}/${asset.id}/${asset.name}`;
  const cache = caches.default;
  const range = request.headers.get('range');

  if (cacheable) {
    const lookup = new Request(key, { headers: range ? { range } : {} });
    const hit = await cache.match(lookup);
    if (hit) return withState(request, hit, 'HIT');
  }

  if (request.method === 'HEAD') {
    return new Response(null, { headers: { ...headers, 'content-length': String(asset.size), 'x-openweir-cache': 'MISS' } });
  }

  const upstream = await fetch(asset.url, { headers: range ? { range } : {}, redirect: 'follow' });
  if (upstream.status !== 200 && upstream.status !== 206) {
    upstream.body?.cancel();
    return new Response('The file could not be fetched from GitHub. Try again in a minute.\n', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'retry-after': '60' },
    });
  }
  // The visitor gets the upstream stream at once; a second fetch fills the cache
  // so the visitor's download speed never holds the fill back.
  if (cacheable) ctx.waitUntil(fill(key, asset, headers));

  const out = new Headers(headers);
  for (const h of ['content-length', 'content-range']) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  out.set('x-openweir-cache', 'MISS');
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

async function fill(key: string, asset: Asset, headers: Record<string, string>) {
  const upstream = await fetch(asset.url, { redirect: 'follow' });
  if (upstream.status !== 200 || Number(upstream.headers.get('content-length')) !== asset.size) {
    upstream.body?.cancel();
    return;
  }
  await caches.default.put(key, new Response(upstream.body, { headers: { ...headers, 'content-length': String(asset.size) } }));
}

function withState(request: Request, response: Response, state: string): Response {
  const out = new Response(request.method === 'HEAD' ? null : response.body, response);
  out.headers.set('x-openweir-cache', state);
  return out;
}

function fallback(location: string): Response {
  return new Response(null, { status: 302, headers: { location, 'cache-control': 'no-store' } });
}

function redirect(location: string, status: 301 | 302): Response {
  return new Response(null, { status, headers: { location, 'cache-control': 'public, max-age=300' } });
}

function unavailable(): Response {
  return new Response('Release information is unavailable right now. Try again in a minute.\n', {
    status: 503,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'retry-after': '60' },
  });
}

async function notFound(request: Request, env: Env): Promise<Response> {
  const page = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url)));
  return new Response(request.method === 'HEAD' ? null : page.body, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60' },
  });
}
