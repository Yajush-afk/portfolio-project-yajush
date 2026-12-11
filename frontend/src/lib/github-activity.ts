import { parse } from 'node-html-parser';

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const dayMs = 86_400_000;

interface ContributionDateRange {
  from: string;
  to: string;
}

export function contributionDateRange(): ContributionDateRange {
  const to = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Kolkata' });
  return { from: `${to.slice(0, 4)}-01-01`, to };
}

export async function fetchContributionDays(username: string, { from, to }: ContributionDateRange): Promise<ContributionDay[]> {
  const url = new URL(`/users/${encodeURIComponent(username)}/contributions`, 'https://github.com');
  url.search = new URLSearchParams({ from, to }).toString();
  const response = await fetch(url, {
    headers: { 'Accept-Language': 'en-US' },
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);

  const calendar = parse(await response.text());
  const labels = new Map(calendar.querySelectorAll('tool-tip[for]').map((label) => [
    label.getAttribute('for'),
    label.text.trim(),
  ]));

  // GitHub can return the rest of the calendar year beyond the requested end date.
  const days = calendar.querySelectorAll('td.ContributionCalendar-day[data-date]').filter((cell) => {
    const date = cell.getAttribute('data-date') ?? '';
    return date >= from && date <= to;
  }).map((cell) => {
    const date = cell.getAttribute('data-date') ?? '';
    const level = cell.getAttribute('data-level') ?? '';
    const label = labels.get(cell.id) ?? '';
    const count = label.match(/^([\d,]+|No) contributions? on\b/iu)?.[1];
    const timestamp = Date.parse(date);

    if (!/^\d{4}-\d{2}-\d{2}$/u.test(date) || !Number.isFinite(timestamp) || !/^[0-4]$/u.test(level) || count === undefined) {
      throw new Error('GitHub contribution calendar markup did not match the expected format');
    }

    return { date, level: Number(level), count: count === 'No' ? 0 : Number(count.replaceAll(',', '')) };
  }).sort((left, right) => left.date.localeCompare(right.date));

  const expectedDays = (Date.parse(to) - Date.parse(from)) / dayMs + 1;
  if (days.length !== expectedDays || days.some(({ date }, index) =>
    index > 0 && Date.parse(date) - Date.parse(days[index - 1].date) !== dayMs
  )) {
    throw new Error('GitHub did not return all requested contribution dates');
  }

  return days;
}
