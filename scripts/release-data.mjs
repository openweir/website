// Writes src/data/releases.json: stars and the recent releases of the public
// repositories the site serves under /dl/. The release-data workflow runs it and
// commits the file when it changes; that commit deploys the site.
//
//   node scripts/release-data.mjs          GITHUB_TOKEN, if set, raises the rate limit
import { writeFile } from 'node:fs/promises';

const OWNER = 'openweir';
const REPOS = ['app-native', 'openwrt'];
const KEEP = 5;
const OUT = new URL('../src/data/releases.json', import.meta.url);

async function github(path) {
  const headers = { accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28', 'user-agent': 'openweir.org' };
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(`https://api.github.com${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub ${path}: ${response.status} ${await response.text()}`);
  return response.json();
}

const data = {};
for (const repo of REPOS) {
  const [info, list] = await Promise.all([
    github(`/repos/${OWNER}/${repo}`),
    github(`/repos/${OWNER}/${repo}/releases?per_page=${KEEP + 5}`),
  ]);
  const download = `https://github.com/${OWNER}/${repo}/releases/download/`;
  data[repo] = {
    stars: info.stargazers_count,
    releases: list
      .filter((r) => !r.draft)
      .slice(0, KEEP)
      .map((r) => ({
        tag: r.tag_name,
        version: r.tag_name.replace(/^v/, ''),
        prerelease: r.prerelease,
        published: r.published_at,
        page: r.html_url,
        assets: r.assets
          .filter((a) => a.state === 'uploaded' && a.browser_download_url.startsWith(download))
          .map((a) => ({
            id: a.id,
            name: a.name,
            size: a.size,
            sha256: a.digest?.startsWith('sha256:') ? a.digest.slice(7) : null,
            updated: a.updated_at,
          }))
          .sort((a, b) => a.name.localeCompare(b.name)),
      })),
  };
}

await writeFile(OUT, `${JSON.stringify(data, null, 2)}\n`);
console.log(REPOS.map((r) => `${r}: ${data[r].releases[0]?.tag ?? 'no releases'}, ${data[r].stars} stars`).join('\n'));
