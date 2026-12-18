import { ArrowUpRight, Expand, X } from 'lucide-react'
import { useRef } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../types/project'

function Preview({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null)
  if (!project.image) return null
  const imageProps = {
    ...project.image,
    loading: 'lazy',
    decoding: 'async',
  } as const
  return (
    <>
      <button
        className="group relative mb-[22px] grid aspect-[1.7] w-full items-start overflow-hidden rounded-[15px] px-[7%] pt-[9%] md:mb-7 md:rounded-[22px] bg-[#d5efe6] group-nth-2/project:bg-[#dfe7ff] group-nth-3/project:bg-[#f5dfce]"
        aria-label={'Ampliar captura de ' + project.name}
        onClick={() => dialog.current?.showModal()}
      >
        <img
          {...imageProps}
          className="w-full rounded-[9px] motion-safe:transition-transform motion-safe:duration-350 motion-safe:group-hover:scale-[1.035]"
        />
        <Expand
          className="absolute top-1.5 right-2 w-[15px] text-[#18222b] md:top-2.5 md:right-4 md:w-[18px]"
          size={18}
          aria-hidden="true"
        />
      </button>
      <dialog
        className="m-auto max-h-[95dvh] max-w-[94vw] bg-transparent text-foreground backdrop:bg-[#000b]"
        ref={dialog}
        aria-label={project.name}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <button
          className="mb-2.5 ml-auto grid size-11 place-items-center rounded-full bg-background"
          aria-label="Fechar captura"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <img {...imageProps} className="max-h-[80dvh] object-contain" />
      </dialog>
    </>
  )
}
export function Projects() {
  return (
    <section
      className="wrap pb-section-end"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <div className="mb-4 flex flex-col items-start justify-between md:mb-8 md:flex-row md:items-center">
        <h2 id="projects-title">Projetos selecionados</h2>
        <a
          className="link"
          href="https://github.com/ArthurMartinns?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          Todos no GitHub <ArrowUpRight />
        </a>
      </div>
      <div className="grid grid-cols-1 gap-9 md:grid-cols-2 md:gap-x-8 md:gap-y-10">
        {projects.map((project) => (
          <article
            key={project.repository}
            className={
              project.image
                ? 'group/project flex min-w-0 flex-col'
                : 'col-span-full grid grid-cols-1 gap-3 pt-[30px] md:grid-cols-[1fr_2.4fr_auto] md:gap-[5%] md:pt-10'
            }
          >
            <Preview project={project} />
            <div>
              <h3>{project.name}</h3>
              {project.status && (
                <strong className="mt-3 block text-[14px] text-accent">
                  {project.status}
                </strong>
              )}
            </div>
            <div className="leading-[1.6] text-muted md:text-[17px]">
              <p className={project.image ? 'my-3' : 'mb-3'}>
                {project.description}
              </p>
              <p className="my-3">{project.decision}</p>
              <p className="mx-auto mt-5 mb-2 text-[14px] font-[520] text-foreground">
                {project.stack}
              </p>
            </div>
            <div
              className={`flex flex-wrap items-center gap-5 ${project.image ? 'mt-auto' : 'self-start'}`}
            >
              {project.demo && (
                <a
                  className="link"
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver demonstração <ArrowUpRight />
                </a>
              )}
              <a
                className="link"
                href={'https://github.com/ArthurMartinns/' + project.repository}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={'Ver código de ' + project.name}
              >
                Ver código <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
