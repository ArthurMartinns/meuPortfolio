import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import portrait from '../assets/portrait.png'

const action =
  'group flex min-h-12 items-center gap-2 rounded-full px-[clamp(12px,4vw,22px)] text-[clamp(14px,3.8vw,16px)] font-[550] tracking-tight hover:bg-accent hover:text-on-accent sm:min-h-[54px] sm:gap-3 sm:px-6'

const intro = 'Olá, eu sou '
const name = 'Arthur Martins'
const greeting = intro + name + '.'

function Greeting() {
  const [motion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)'),
  )
  const [count, setCount] = useState(motion.matches ? greeting.length : 0)

  useEffect(() => {
    let index = 0
    let deleting = false
    let timer: number

    function tick() {
      index += deleting ? -1 : 1
      setCount(index)
      if (index === greeting.length) deleting = true
      if (index === 0) deleting = false
      const delay = deleting ? 35 : 65
      timer = window.setTimeout(tick, index === greeting.length ? 3200 : delay)
    }

    function syncMotion() {
      window.clearTimeout(timer)
      index = 0
      deleting = false
      if (motion.matches) setCount(greeting.length)
      else timer = window.setTimeout(tick, 65)
    }

    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', syncMotion)
    }
  }, [motion])

  return (
    <p className="mb-6 text-[clamp(20px,6.45vw,36px)] leading-tight tracking-[-0.04em]">
      <span className="sr-only">{greeting}</span>
      <span aria-hidden="true" className="relative inline-block">
        <span className="invisible">
          {intro}
          <strong>{name}</strong>.
        </span>
        <span className="absolute inset-0 text-left whitespace-pre">
          {intro.slice(0, count)}
          <strong>{name.slice(0, Math.max(0, count - intro.length))}</strong>
          {count === greeting.length ? (
            '.'
          ) : (
            <span className="absolute top-[10%] h-[80%] w-0.5 bg-accent" />
          )}
        </span>
      </span>
    </p>
  )
}

function HeroSketches() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 mx-auto max-w-[1180px] fill-none stroke-current text-accent [&_svg]:absolute [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]"
    >
      <svg
        viewBox="0 0 90 68"
        strokeWidth="4.5"
        className="top-20 left-[7%] w-[clamp(44px,6vw,84px)] -rotate-12 md:top-[34%] md:left-[9%]"
      >
        <path d="M25 15Q14 22 5 33Q13 43 23 49M56 5Q44 30 33 62M68 18Q78 25 85 36L65 51" />
      </svg>
      <svg
        viewBox="0 0 132 112"
        strokeWidth="4"
        className="top-24 right-[6%] w-[clamp(56px,10vw,124px)] md:top-[48%] md:right-[7%]"
      >
        <path d="M123 7C132 45 99 70 75 57C52 44 78 20 92 43C109 71 69 104 9 87M25 73L6 86Q16 98 28 105" />
      </svg>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative px-3 pt-[clamp(32px,5vh,64px)] pb-[clamp(80px,12vh,144px)] text-center"
    >
      <HeroSketches />
      <div className="relative mx-auto mb-5 size-23 md:size-[106px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 47 46"
          className="absolute -top-[6%] left-[91%] w-[34%] fill-none stroke-current text-accent"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M4 23 10 4M16 29 35 11M23 41 43 36" />
        </svg>
        <div className="size-full overflow-hidden rounded-full bg-[#c5dbff]">
          <img
            className="w-full origin-top scale-[1.3]"
            src={portrait}
            width="380"
            height="380"
            fetchPriority="high"
            alt=""
          />
        </div>
      </div>
      <Greeting />
      <h1
        id="hero-title"
        className="text-[clamp(34px,10.5vw,80px)] leading-[1.02] font-[555] tracking-[-0.07em] motion-safe:animate-arrive"
      >
        Engenheiro de{' '}
        <span className="relative mx-auto block w-fit text-accent">
          <span className="font-display text-[1.14em] font-[485] tracking-[-0.065em] italic">
            software
          </span>
          .
          <svg
            aria-hidden="true"
            viewBox="0 0 440 30"
            className="absolute top-[98%] left-[8%] w-[87%] fill-current"
          >
            <path d="M2 23C99 1 304 -9 433 15Q443 18 434 19C301 6 142 9 6 28Q-2 29 2 23Z" />
          </svg>
        </span>
      </h1>
      <p className="mx-auto mt-[clamp(32px,4vw,58px)] max-w-[28em] px-1 text-[clamp(17px,1.4vw,20px)] leading-[1.55] tracking-tight text-balance text-muted">
        Hoje atuo em{' '}
        <strong className="font-[550] text-foreground">
          QA &amp; AI na TOTVS
        </strong>
        . Antes, desenvolvi sistemas corporativos com React, TypeScript e
        Node.js.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-3">
        <a
          className={`${action} bg-foreground text-background`}
          href="#projetos"
        >
          Ver projetos
          <ArrowDown
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
            size={18}
          />
        </a>
        <a className={`${action} bg-card`} href="#contato">
          Falar comigo
          <ArrowUpRight
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            size={18}
          />
        </a>
      </div>
    </section>
  )
}
