import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const socialLink =
  'hidden size-11 place-items-center text-[20px] hover:text-accent min-[981px]:grid'

const navigation = [
  { label: 'Início', href: '#inicio' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contato', href: '#contato' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#inicio')
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0
    const sections = navigation
      .map((item) => item.href)
      .map((id) => document.getElementById(id.slice(1)))
      .filter((section): section is HTMLElement => section !== null)

    function updateSection() {
      frame = 0
      let current = '#inicio'
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 150)
          current = `#${section.id}`
      }
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      ) {
        current = '#contato'
      }
      setActiveSection(current)
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateSection)
    }

    updateSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      )
        setIsMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [isMenuOpen])

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-5 bg-background"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsMenuOpen(false)
      }}
    >
      <div className="wrap relative flex h-[68px] items-center justify-between md:h-22">
        <a
          href="#inicio"
          aria-label="Arthur Martins — início"
          className="pb-[7px] text-[31px] leading-none font-extrabold tracking-[-0.095em] max-md:mr-auto md:text-4xl/none"
          onClick={() => setIsMenuOpen(false)}
        >
          am<span className="text-accent">.</span>
        </a>
        <button
          className="order-2 ml-1.5 grid size-11 place-items-center md:hidden"
          type="button"
          ref={menuButtonRef}
          aria-expanded={isMenuOpen}
          aria-controls="navigation"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
        <nav
          id="navigation"
          aria-label="Principal"
          className={`absolute left-1/2 top-full w-full -translate-x-1/2 rounded-[18px] bg-card p-2.5 md:top-auto md:flex md:w-auto md:rounded-full md:p-[5px] ${isMenuOpen ? 'grid motion-safe:animate-menu' : 'hidden'}`}
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              className="grid min-h-12 place-items-center rounded-[22px] px-[11px] font-[510] hover:text-accent aria-[current=location]:bg-foreground aria-[current=location]:text-background md:min-h-10 md:text-[14px] min-[981px]:px-[17px]"
              href={item.href}
              aria-current={
                activeSection === item.href ? 'location' : undefined
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center">
          <a
            className={socialLink}
            href="https://github.com/ArthurMartinns"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Arthur Martins"
          >
            <FaGithub />
          </a>
          <a
            className={socialLink}
            href="https://www.linkedin.com/in/arthurmarrtins/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Arthur Martins"
          >
            <FaLinkedinIn />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
