import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react'

const emailContainer = [
  'inline-flex items-center gap-2 rounded-full border border-outline bg-background p-[5px] pl-3 text-[14px] tracking-[-0.03em]',
  'max-[366px]:flex-col max-[366px]:items-start max-[366px]:gap-3.5 max-[366px]:border-0 max-[366px]:bg-transparent max-[366px]:p-0 max-[366px]:text-[16px]',
  'min-[521px]:gap-2.5 min-[521px]:p-[7px] min-[521px]:pl-3.5 min-[521px]:text-[15px]',
  'min-[991px]:gap-[18px] min-[991px]:pl-6 min-[991px]:text-[18px]',
].join(' ')

const copyButton = [
  'flex min-h-11 min-w-[92px] items-center justify-center gap-1 rounded-full bg-foreground text-[14px] font-[550] tracking-[-0.015em] text-background',
  'hover:bg-accent hover:text-on-accent max-[366px]:min-w-[116px]',
  'min-[521px]:min-h-12 min-[521px]:min-w-[95px] min-[521px]:gap-2 min-[521px]:text-[15px] min-[991px]:min-w-28',
].join(' ')

const resumeButton =
  'inline-flex min-h-11 items-center gap-2 rounded-full bg-background px-[18px] text-[14px] font-[520] disabled:cursor-not-allowed disabled:text-muted'
const email = 'arthurmartinsdev@gmail.com'
const links = [
  [
    'LinkedIn',
    'in/arthurmarrtins',
    'https://www.linkedin.com/in/arthurmarrtins/',
  ],
  ['GitHub', '@ArthurMartinns', 'https://github.com/ArthurMartinns'],
  ['WhatsApp', '+55 31 99700-2244', 'https://wa.me/5531997002244'],
]

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = window.setTimeout(
      () => setStatus('idle'),
      status === 'copied' ? 2200 : 6000,
    )
    return () => window.clearTimeout(timer)
  }, [status])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="bg-card pt-[clamp(60px,8vw,110px)] pb-section-end"
    >
      <div className="wrap grid items-start gap-14 max-[841px]:max-w-[585px] min-[841px]:grid-cols-2 min-[841px]:gap-[5%] min-[991px]:gap-[8%]">
        <div className="relative">
          <h2
            className="text-[10.45vw] tracking-[-0.06em] min-[521px]:text-[clamp(42px,4.5vw,58px)]"
            id="contact-title"
          >
            Vamos conversar?
          </h2>
          <p className="mt-5 mb-[30px] max-w-[410px] text-[17px] leading-[1.6] text-muted">
            Tem uma ideia ou quer trocar experiências sobre desenvolvimento, QA
            &amp; AI? Me escreva.
          </p>
          <div className={emailContainer}>
            <a
              className="select-all hover:text-accent"
              href={'mailto:' + email}
            >
              {email}
            </a>
            <button
              className={copyButton}
              type="button"
              onClick={copyEmail}
            >
              {status === 'copied' ? <Check size={16} /> : <Copy size={16} />}
              {status === 'copied' ? 'Copiado!' : 'Copiar'}
              <span className="sr-only"> e-mail</span>
            </button>
          </div>
          <div
            role="status"
            className="absolute right-[5%] left-0 mt-2.5 text-[14px]"
          >
            {status === 'copied' && (
              <span className="sr-only">E-mail copiado.</span>
            )}
            {status === 'error' && 'Selecione o endereço e copie manualmente.'}
          </div>
        </div>
        <div>
          <ul className="max-w-[640px] border-t border-border">
            {links.map(([label, value, href]) => (
              <li key={label}>
                <a
                  className="grid min-h-14 grid-cols-[32%_1fr_auto] items-center border-b border-border text-[14px] font-[510] hover:text-accent min-[521px]:grid-cols-[30%_1fr_auto] min-[521px]:text-[15px]"
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <span className="font-normal text-muted">{value}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-[34px]">
            <h3 className="text-[16px] tracking-tight">Currículo em PDF</h3>
            <div className="mt-[15px] flex gap-2.5">
              <button className={resumeButton} type="button" disabled>
                <Download size={16} aria-hidden="true" /> Português
              </button>
              <button className={resumeButton} type="button" disabled>
                <Download size={16} aria-hidden="true" /> Inglês
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

