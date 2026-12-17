type Entry = {
  period: string
  category: string
  organization: string
  role: string
  description: string
  current?: boolean
}

const experience: Entry[] = [
  {
    period: 'Atualmente',
    category: 'Trabalho',
    organization: 'TOTVS',
    role: 'QA & AI',
    description:
      'Hoje combino minha experiência em desenvolvimento com o trabalho em qualidade de software e inteligência artificial.',
    current: true,
  },
  {
    period: 'Jan 2025 – Jul 2026',
    category: 'Trabalho',
    organization: 'P. Avelar Engenharia',
    role: 'Desenvolvedor front-end júnior',
    description:
      'Criei interfaces com React e TypeScript para sistemas de engenharia, arquitetura e urbanismo. Também integrei APIs REST e desenvolvi funcionalidades em Node.js.',
  },
  {
    period: 'Jan 2024 – Jan 2025',
    category: 'Estágio',
    organization: 'P. Avelar Engenharia',
    role: 'Estagiário de TI',
    description:
      'Investiguei falhas em aplicações internas e participei de correções, testes e documentação.',
  },
]

const education: Entry[] = [
  {
    period: 'Conclusão prevista em 2028',
    category: 'Graduação',
    organization: 'PUC Minas',
    role: 'Engenharia de Software',
    description:
      'Curso o bacharelado com interesse em arquitetura de software, computação em nuvem e segurança.',
  },
  {
    period: '2022 – 2024',
    category: 'Curso técnico',
    organization: 'Colégio COTEMIG',
    role: 'Técnico em Tecnologia',
    description:
      'Aprendi lógica de programação, desenvolvimento web e mobile, infraestrutura e redes.',
  },
]

function JourneyList({ entries }: { entries: Entry[] }) {
  return (
    <ol className="divide-y divide-border border-y border-border">
      {entries.map(
        ({ period, category, organization, role, description, current }) => (
          <li
            key={role}
            className="grid grid-cols-1 gap-x-[3%] gap-y-2.5 py-[22px] min-[641px]:grid-cols-[31%_1fr] min-[641px]:py-7 min-[961px]:grid-cols-[22%_28%_1fr]"
          >
            <div className="flex flex-wrap justify-between gap-[5px] text-[13px] leading-[1.55] tabular-nums min-[641px]:flex-col min-[641px]:justify-start min-[641px]:text-[14px] min-[641px]:max-[961px]:row-span-2">
              <span
                className={
                  current
                    ? 'inline-flex items-center gap-2 font-[550] text-accent before:size-[7px] before:rounded-full before:bg-current'
                    : undefined
                }
              >
                {period}
              </span>
              <span className="text-muted">{category}</span>
            </div>
            <div>
              <h3 className="text-[18px] leading-tight tracking-[-0.03em]">
                {organization}
              </h3>
              <p className="mt-1 text-[15px] leading-[1.55] text-pretty text-muted">
                {role}
              </p>
            </div>
            <p className="text-[15px] leading-[1.55] text-pretty">
              {description}
            </p>
          </li>
        ),
      )}
    </ol>
  )
}

export function About() {
  return (
    <div id="sobre" className="bg-card pt-section-start pb-section-end">
      <div className="wrap">
        <section aria-labelledby="experience-title">
          <h2
            className="section-heading mb-[22px] min-[641px]:mb-8"
            id="experience-title"
          >
            Experiência
          </h2>
          <JourneyList entries={experience} />
        </section>
        <section
          className="mt-[clamp(40px,5vw,64px)]"
          aria-labelledby="education-title"
        >
          <h2
            className="section-heading mb-[22px] min-[641px]:mb-8"
            id="education-title"
          >
            Formação
          </h2>
          <JourneyList entries={education} />
        </section>
      </div>
    </div>
  )
}
