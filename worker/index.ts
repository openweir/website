/// <reference types="@cloudflare/workers-types" />
// The site's static files, plus /dl/: release files of OpenWeir's public
// repositories served from openweir.org through Cloudflare's cache. Which files
// exist comes from the release snapshot bundled at build time (src/data/releases.json),
// so serving never waits on GitHub's API.
//
//   /dl/releases.json                 versions, sizes, SHA-256 and stars
//   /dl/<repo>/latest/<file>          302 to the newest release that has <file>, named without its version
//   /dl/<repo>/<tag>/<file>           the file itself, from the edge cache once fetched;
//                                     releases older than the snapshot go to GitHub
import { OWNER, REPOS, data, newest, summary, type Asset, type RepoName, type Release } from '../src/data/releases';

interface Env {
  ASSETS: Fetcher;
}

// The Cache API refuses objects over 512 MB; larger files stream from GitHub every time.
const CACHE_LIMIT = 500 * 1024 * 1024;
const SUMMARY = JSON.stringify(summary());

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/dl' || url.pathname.startsWith('/dl/')) return download(request, url, env, ctx);
    return env.ASSETS.fetch(request);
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
    return new Response(request.method === 'HEAD' ? null : SUMMARY, {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=300',
        'x-content-type-options': 'nosniff',
      },
    });
  }
  if (parts.length !== 3) return notFound(request, env);
  const [repo, tag, name] = parts as [RepoName, string, string];
  if (!REPOS.includes(repo) || !/^[A-Za-z0-9._+-]+$/.test(name)) return notFound(request, env);

  if (tag === 'latest') {
    const found = newest(repo, name);
    if (!found) return notFound(request, env);
    return redirect(`/dl/${repo}/${found.release.tag}/${found.asset.name}`, 302);
  }
  if (!/^v\d+(\.\d+){1,3}$/.test(tag)) return notFound(request, env);

  const release = data[repo].releases.find((r) => r.tag === tag);
  if (!release) return redirect(`https://github.com/${OWNER}/${repo}/releases/download/${tag}/${name}`, 302);
  const asset = release.assets.find((a) => a.name === name);
  if (!asset) return notFound(request, env);
  return serve(request, url, release, repo, asset, ctx);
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

async function serve(request: Request, url: URL, release: Release, repo: RepoName, asset: Asset, ctx: ExecutionContext): Promise<Response> {
  const source = `https://github.com/${OWNER}/${repo}/releases/download/${release.tag}/${asset.name}`;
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

  const upstream = await fetch(source, { headers: range ? { range } : {}, redirect: 'follow' });
  if (upstream.status !== 200 && upstream.status !== 206) {
    upstream.body?.cancel();
    return new Response('The file could not be fetched from GitHub. Try again in a minute.\n', {
      status: 502,
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'retry-after': '60' },
    });
  }
  // The visitor gets the upstream stream at once; a second fetch fills the cache
  // so the visitor's download speed never holds the fill back.
  if (cacheable) ctx.waitUntil(fill(key, source, asset.size, headers));

  const out = new Headers(headers);
  for (const h of ['content-length', 'content-range']) {
    const v = upstream.headers.get(h);
    if (v) out.set(h, v);
  }
  out.set('x-openweir-cache', 'MISS');
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

async function fill(key: string, source: string, size: number, headers: Record<string, string>) {
  const upstream = await fetch(source, { redirect: 'follow' });
  if (upstream.status !== 200 || Number(upstream.headers.get('content-length')) !== size) {
    upstream.body?.cancel();
    return;
  }
  await caches.default.put(key, new Response(upstream.body, { headers: { ...headers, 'content-length': String(size) } }));
}

function withState(request: Request, response: Response, state: string): Response {
  const out = new Response(request.method === 'HEAD' ? null : response.body, response);
  out.headers.set('x-openweir-cache', state);
  return out;
}


function redirect(location: string, status: 301 | 302): Response {
  return new Response(null, { status, headers: { location, 'cache-control': 'public, max-age=300' } });
}

async function notFound(request: Request, env: Env): Promise<Response> {
  const page = await env.ASSETS.fetch(new Request(new URL('/404.html', request.url)));
  return new Response(request.method === 'HEAD' ? null : page.body, {
    status: 404,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=60' },
  });
}
