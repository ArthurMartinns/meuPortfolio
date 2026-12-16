import type { IncomingMessage, ServerResponse } from 'node:http'

import type { Activity, Repository } from '../src/types/activity.ts'

const user = 'ArthurMartinns'
const api = 'https://api.github.com/users/' + user

export function parseCalendar(html: string) {
  // GitHub supplies each count in the accessible tooltip for its calendar cell.
  const counts = new Map<string, number>()
  for (const [, id, text] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g,
  )) {
    counts.set(id, text === 'No' ? 0 : Number(text.replaceAll(',', '')))
  }
  const days: { date: string; count: number; level: string }[] = []
  for (const [cell] of html.matchAll(/<td\b[^>]*data-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="([\d-]+)"/)?.[1]
    const id = cell.match(/\bid="([^"]+)"/)?.[1]
    const level = cell.match(/data-level="([0-4])"/)?.[1]
    const count = counts.get(id ?? '')
    if (!date || !level || count === undefined)
      throw new Error('Invalid GitHub day')
    days.push({ date, count, level })
  }
  days.sort((a, b) => a.date.localeCompare(b.date))
  if (
    days.length < 365 ||
    days.length > 372 ||
    days.some(
      (day, i) =>
        Date.parse(day.date) !== Date.parse(days[0].date) + i * 86400000,
    )
  )
    throw new Error('Incomplete GitHub calendar')
  return {
    start: days[0].date,
    counts: days.map((day) => day.count),
    levels: days.map((day) => day.level).join(''),
  }
}

async function request(url: string) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'ArthurMartinns-portfolio',
      'Accept-Language': 'en-US',
    },
    signal: AbortSignal.timeout(6000),
  })
  if (!response.ok) throw new Error('GitHub HTTP ' + response.status)
  return response
}

export async function fetchActivity(): Promise<Activity> {
  const [html, repos, profile]: [
    string,
    Repository[],
    { public_repos: number },
  ] = await Promise.all([
    request('https://github.com/users/' + user + '/contributions').then((r) =>
      r.text(),
    ),
    request(api + '/repos?sort=pushed&per_page=5').then(
      (r) => r.json() as Promise<Repository[]>,
    ),
    request(api).then((r) => r.json() as Promise<{ public_repos: number }>),
  ])
  return {
    ...parseCalendar(html),
    totalRepos: profile.public_repos,
    repositories: repos
      .filter((repo) => repo.name !== user)
      .slice(0, 4)
      .map(({ name, description, language }) => ({
        name,
        description,
        language,
      })),
  }
}

let cache: { expires: number; data: Activity } | undefined

export default async function github(
  _req: IncomingMessage,
  res: ServerResponse,
) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  try {
    if (!cache || cache.expires <= Date.now()) {
      cache = { data: await fetchActivity(), expires: Date.now() + 3600000 }
    }
    res.setHeader(
      'Cache-Control',
      'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
    )
    res.end(JSON.stringify(cache.data))
  } catch {
    res.statusCode = cache ? 200 : 503
    res.end(JSON.stringify(cache?.data ?? null))
  }
}
