import { writeFile } from 'node:fs/promises';
import { profile } from '../src/data/portfolio.ts';
import { contributionDateRange, fetchContributionDays } from '../src/lib/github-activity.ts';

const days = await fetchContributionDays(profile.githubUsername, contributionDateRange());
const snapshot = new URL('../src/data/github-activity.json', import.meta.url);
const rows = days.map((day) => '  ' + JSON.stringify(day));
await writeFile(snapshot, '[\n' + rows.join(',\n') + '\n]\n');
console.log(`Saved ${days.length} contribution days through ${days.at(-1)?.date}`);
