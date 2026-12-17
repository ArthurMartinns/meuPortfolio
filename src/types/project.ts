export type Project = {
  name: string
  repository: string
  demo?: string
  image?: { src: string; alt: string; width: number; height: number }
  description: string
  decision: string
  stack: string
  status?: string
}
