import aws from '../assets/aws-academy-cloud-foundations.png'
import safety from '../assets/cisco-digital-safety-security-awareness.png'
import hardware from '../assets/cisco-computer-hardware-basics.png'

const credentials: {
  title: string
  issuer: string
  image: string
  url?: string
}[] = [
  { title: 'Cloud Foundations — Trained', issuer: 'AWS Academy', image: aws },
  {
    title: 'Digital Safety and Security Awareness',
    issuer: 'Cisco Networking Academy',
    image: safety,
  },
  {
    title: 'Computer Hardware Basics',
    issuer: 'Cisco Networking Academy',
    image: hardware,
  },
]

export function Certifications() {
  return (
    <section
      className="mt-[50px] grid grid-cols-1 gap-[26px] md:mt-20 min-[981px]:grid-cols-[0.85fr_1.15fr] min-[981px]:gap-[9%]"
      aria-labelledby="credentials-title"
    >
      <h3 id="credentials-title">Certificações</h3>
      <ul className="grid grid-cols-4 gap-3 min-[541px]:grid-cols-3">
        {credentials.map(({ image, title, issuer, url }) => (
          <li
            key={title}
            className="flex flex-col items-center rounded-[18px] bg-card px-2 pt-[22px] pb-[18px] text-center text-balance max-[541px]:col-span-2 max-[541px]:odd:last:col-start-2 min-[541px]:px-3"
          >
            <img src={image} alt="" loading="lazy" width="72" height="72" />
            <h4 className="mt-4 mb-2.5 grid flex-1 items-center text-[14px] leading-[1.3] font-[550] tracking-tight min-[541px]:text-[15px]">
              {url ? (
                <a
                  className="hover:text-accent hover:underline"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {title}
                </a>
              ) : (
                title
              )}
            </h4>
            <span className="text-[12px] leading-[1.4] text-muted">
              {issuer}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
