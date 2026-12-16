import { ArrowUp } from 'lucide-react'
export function Footer() {
  return (
    <footer className="bg-card">
      <div className="wrap flex items-center justify-between py-5 text-[13px] md:text-[14px]">
        © {new Date().getFullYear()} Arthur Martins
        <a className="link max-md:text-[13px]" href="#inicio">
          Voltar ao topo <ArrowUp />
        </a>
      </div>
    </footer>
  )
}
