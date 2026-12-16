import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Activity } from '../types/activity'
import snapshot from '../data/github.json'
import { dateAt, summarize } from '../data/activity'
import styles from './GitHubActivity.module.css'

const heading =
  'flex flex-col items-start justify-between md:flex-row md:items-center md:gap-3'
const profileLink =
  'flex min-h-11 items-center gap-[5px] text-[14px] text-muted hover:text-accent'
const profile = 'https://github.com/ArthurMartinns'
const summaries: Record<string, string> = {
  'monvi-flow': 'Controle de contas, gastos e orçamentos pessoais.',
  'clear-access': 'Análise de acessibilidade de páginas web.',
  meuPortfolio: 'Meu portfólio em React e TypeScript.',
  locadora: 'Estudo de testes com JUnit e Mockito.',
}
const dateFormat = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' })
const months = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
]
const steps: Record<string, number> = {
  ArrowLeft: -7,
  ArrowRight: 7,
  ArrowUp: -1,
  ArrowDown: 1,
}

function Calendar({ data }: { data: Activity }) {
  const scroll = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const last = data.counts.length - 1
  const offset = dateAt(data.start, 0).getUTCDay()
  const weeks = Math.ceil((offset + last + 1) / 7)
  const range =
    dateFormat.format(dateAt(data.start, 0)) +
    ' – ' +
    dateFormat.format(dateAt(data.start, last))
  function label(i: number) {
    const n = data.counts[i]
    return (
      dateFormat.format(dateAt(data.start, i)) +
      ' · ' +
      n +
      (n === 1 ? ' contribuição' : ' contribuições')
    )
  }

  useEffect(() => {
    const el = scroll.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [data.start, weeks])

  return (
    <figure className="mb-8 rounded-[14px] border border-border px-2.5 py-3.5 md:mb-[42px] md:rounded-[20px] md:px-8 md:py-6">
      <div className="overflow-x-auto [scrollbar-width:thin]" ref={scroll}>
        <div
          className="grid min-w-[1000px] gap-1 p-[5px] md:min-w-[800px]"
          style={{ gridTemplateColumns: 'repeat(' + weeks + ', 1fr)' }}
          role="group"
          aria-label="Contribuições diárias. Use as setas para navegar."
        >
          {Array.from({ length: weeks }, (_, week) => {
            const date = dateAt(data.start, week * 7 - offset)
            if ((week > 0 && date.getUTCDate() > 7) || week > weeks - 2)
              return null
            if (week === 0 && date.getUTCDate() > 17) return null
            return (
              <span
                key={week}
                className="row-start-1 mb-1 w-0 text-[12px] text-muted"
                style={{ gridColumn: week + 1 }}
                aria-hidden="true"
              >
                {months[date.getUTCMonth()]}
              </span>
            )
          })}
          {data.counts.map((_, i) => (
            <button
              key={i}
              type="button"
              className="aspect-square min-w-0 rounded-[3px] outline-offset-1 hover:outline-2 hover:outline-foreground focus-visible:outline-2 focus-visible:outline-foreground"
              data-level={data.levels[i]}
              style={{
                gridColumn: Math.floor((i + offset) / 7) + 1,
                gridRow: ((i + offset) % 7) + 2,
              }}
              aria-label={label(i)}
              tabIndex={i === last ? 0 : -1}
              onMouseEnter={() => setSelected(i)}
              onMouseLeave={() => setSelected(null)}
              onFocus={() => setSelected(i)}
              onBlur={() => setSelected(null)}
              onClick={() => setSelected(i)}
              onKeyDown={(event) => {
                const step = steps[event.key]
                if (!step) return
                event.preventDefault()
                const buttons =
                  event.currentTarget.parentElement?.querySelectorAll('button')
                buttons?.[i + step]?.focus()
              }}
            />
          ))}
        </div>
      </div>
      <figcaption className="mx-[5px] mt-3.5 flex flex-col flex-wrap items-start justify-between gap-2 text-[13px] text-muted md:flex-row md:items-center md:gap-3">
        <span>{selected === null ? range : label(selected)}</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          Menos{' '}
          {[0, 1, 2, 3, 4].map((level) => (
            <i
              className="size-3 rounded-[3px]"
              key={level}
              data-level={level}
            />
          ))}{' '}
          Mais
        </span>
      </figcaption>
    </figure>
  )
}

export function GitHubActivity() {
  const [data, setData] = useState<Activity>(snapshot)
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/github', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return
        const fresh: Activity = await response.json()
        if (
          fresh.start >= snapshot.start &&
          fresh.counts.length === fresh.levels.length &&
          Array.isArray(fresh.repositories)
        )
          setData(fresh)
      })
      .catch(() => {
        /* Keep the dated snapshot when GitHub is unavailable. */
      })
    return () => controller.abort()
  }, [])

  const { total, active, streak, longest } = summarize(data.counts)
  const metrics = [
    ['Contribuições no período', total],
    ['Dias com contribuições', active],
    ['Sequência atual', streak],
    ['Maior sequência', longest],
  ] as const

  return (
    <section className={styles.activity} aria-labelledby="github-title">
      <div className={heading}>
        <h2 className="section-heading" id="github-title">
          Atividade no GitHub
        </h2>
        <a
          className={profileLink}
          href={profile}
          target="_blank"
          rel="noopener noreferrer"
        >
          @ArthurMartinns <ArrowUpRight size={16} />
        </a>
      </div>
      <dl className="mt-5 mb-[26px] grid grid-cols-2 gap-x-2.5 gap-y-[22px] md:mt-[38px] md:mb-8 md:grid-cols-4 md:gap-5">
        {metrics.map(([title, value], index) => (
          <div className="flex flex-col-reverse gap-1.5" key={title}>
            <dt className="text-[14px] leading-[1.4] tracking-[-0.015em] text-muted md:text-[15px]">
              {title}
            </dt>
            <dd className="text-[clamp(36px,4vw,52px)] leading-[1.1] font-[520] tracking-[-0.06em]">
              {value.toLocaleString('pt-BR')}
              {index >= 2 && (
                <small className="text-[18px] tracking-[-0.03em]">
                  {value === 1 ? ' dia' : ' dias'}
                </small>
              )}
            </dd>
          </div>
        ))}
      </dl>
      <Calendar key={data.start} data={data} />
      <div className={heading}>
        <h3 className="text-[20px] tracking-[-0.035em]">
          Repositórios recentes
        </h3>
        <a
          className={profileLink}
          href={profile + '?tab=repositories'}
          target="_blank"
          rel="noopener noreferrer"
        >
          {data.totalRepos} repositórios públicos <ArrowUpRight size={15} />
        </a>
      </div>
      <ul className="mt-2.5 divide-y divide-border border-y border-border">
        {data.repositories.map((repo) => (
          <li key={repo.name}>
            <a
              className="grid grid-cols-[1fr_auto_auto] items-center gap-x-2.5 gap-y-1.5 py-[17px] text-[15px] hover:text-accent md:grid-cols-[20%_1fr_100px_auto] md:gap-5"
              href={profile + '/' + repo.name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong className="font-[550] wrap-anywhere">{repo.name}</strong>
              <span
                className="col-span-full row-start-2 text-[14px] wrap-anywhere text-muted md:col-auto md:row-auto md:truncate md:text-[15px]"
                title={repo.description ?? undefined}
              >
                {summaries[repo.name] ?? repo.description}
              </span>
              <span className="text-right text-[13px] text-muted">
                {repo.language}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
