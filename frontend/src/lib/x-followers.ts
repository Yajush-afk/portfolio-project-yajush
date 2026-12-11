import { parse } from 'node-html-parser';

export async function readPublicFollowerCount(username: string): Promise<number> {
  const profilePath = `/${encodeURIComponent(username)}`;
  const response = await fetch(new URL(profilePath, 'https://x.com'), {
    headers: { Accept: 'text/html', 'Accept-Language': 'en-US' },
    signal: AbortSignal.timeout(4500),
  });
  if (!response.ok) throw new Error(`X profile returned HTTP ${response.status}`);

  const page = parse(await response.text());
  const profileLinks = page.querySelectorAll('a[href]').filter((link) => {
    const href = link.getAttribute('href');
    return href === `${profilePath}/verified_followers` || href === `${profilePath}/followers`;
  });

  for (const link of profileLinks) {
    const count = link.text.trim().match(/^([\d,]+)\s*followers?$/iu)?.[1];
    if (!count) continue;
    const followers = Number(count.replaceAll(',', ''));
    if (Number.isSafeInteger(followers) && followers >= 0) return followers;
  }

  throw new Error('The public X profile did not include an exact follower count');
}
