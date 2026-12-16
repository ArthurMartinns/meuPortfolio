export type Repository = {
  name: string
  description: string | null
  language: string | null
}

export type Activity = {
  start: string
  counts: number[]
  levels: string
  totalRepos: number
  repositories: Repository[]
}
