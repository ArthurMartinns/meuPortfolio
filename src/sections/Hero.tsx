import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '../assets/portrait.png'
const action =
  'group flex min-h-[50px] items-center gap-[7px] rounded-full px-[clamp(10px,4vw,22px)] text-[clamp(14px,3.8vw,16px)] font-[550] tracking-tight hover:bg-accent hover:text-on-accent md:min-h-[54px] md:gap-3.5 md:px-6 md:text-[16px]'

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="px-[13px] pt-[42px] pb-18 text-center md:px-4 md:pt-[clamp(46px,6vh,84px)] md:pb-[clamp(84px,11vh,138px)]"
    >
      <div className="relative m-auto w-23 text-accent md:w-[106px]">
        <img
          className="aspect-square rounded-full bg-[#c5dbff] object-cover [clip-path:circle(38.45%_at_50%_39%)] [transform:scale(1.3)_translateY(11%)]"
          src={portrait}
          width="380"
          height="380"
          fetchPriority="high"
          alt="Arthur Martins"
        />
        <svg
          className="absolute -top-[6%] left-[91%] w-[34%]"
          aria-hidden="true"
          viewBox="0 0 47 46"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M4 23 10 4M16 29 35 11M23 41 43 36" />
        </svg>
      </div>
      <p className="mx-auto mt-[18px] mb-4 text-[17px] tracking-[-0.035em] md:text-[19px]">
        Olá, sou <strong>Arthur Martins</strong>.
      </p>
      <h1
        className="text-[10.35vw] leading-[1.01] font-[555] tracking-[-0.068em] [word-spacing:0.04em] motion-safe:animate-arrive md:text-[clamp(60px,7.35vw,112px)]"
        id="hero-title"
      >
        Construo e <br />
        <em className="font-display font-[485] tracking-[-0.062em] text-accent">
          aprimoro
        </em>{' '}
        software.
      </h1>
      <p className="mx-auto mt-[23px] max-w-[410px] px-[5px] text-[clamp(17px,1.4vw,20px)] leading-[1.52] tracking-tight text-balance text-muted md:mt-[30px] md:max-w-[535px] md:px-0">
        Hoje atuo em{' '}
        <strong className="font-[550] text-foreground">
          QA &amp; AI na TOTVS
        </strong>
        . Antes, desenvolvi sistemas corporativos com React, TypeScript e
        Node.js.
      </p>
      <div className="mt-[30px] flex justify-center gap-2 md:gap-3">
        <a
          className={`${action} bg-foreground text-background`}
          href="#projetos"
        >
          Ver projetos{' '}
          <ArrowDown
            className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-y-[3px]"
            size={18}
          />
        </a>
        <a className={`${action} bg-card`} href="#contato">
          Falar comigo{' '}
          <ArrowUpRight
            className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            size={18}
          />
        </a>
      </div>
    </section>
  )
}
