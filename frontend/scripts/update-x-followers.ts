import { readFile, writeFile } from 'node:fs/promises';
import { profile } from '../src/data/portfolio.ts';

const [option, tokenPath] = process.argv.slice(2);
const token = (option === '--token-file' && tokenPath
  ? await readFile(tokenPath, 'utf8')
  : process.env.X_BEARER_TOKEN)?.trim();
if (!token) throw new Error('Set X_BEARER_TOKEN to run the X follower lookup');

const url = new URL(`/2/users/by/username/${encodeURIComponent(profile.xUsername)}`, 'https://api.x.com');
url.searchParams.set('user.fields', 'public_metrics');
const response = await fetch(url, {
  headers: { Authorization: `Bearer ${token}` },
  signal: AbortSignal.timeout(10000),
});

if (!response.ok) throw new Error(`X user lookup returned HTTP ${response.status}`);

const user: { data?: { public_metrics?: { followers_count?: number } } } = await response.json();
const followers = user.data?.public_metrics?.followers_count;
if (typeof followers !== 'number' || !Number.isSafeInteger(followers) || followers < 0) {
  throw new Error('X did not return a valid follower count');
}

const snapshot = new URL('../src/data/x-followers.json', import.meta.url);
await writeFile(snapshot, JSON.stringify({ followers, checkedAt: new Date().toISOString() }, null, 2) + '\n');
console.log(`@${profile.xUsername}: ${followers} followers`);
