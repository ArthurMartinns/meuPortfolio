export function summarize(counts: number[]) {
  let total = 0
  let active = 0
  let streak = 0
  let longest = 0
  for (const count of counts) {
    total += count
    if (count > 0) active++
    streak = count > 0 ? streak + 1 : 0
    longest = Math.max(longest, streak)
  }
  return { total, active, streak, longest }
}

export function dateAt(start: string, index: number) {
  return new Date(Date.parse(start) + index * 86400000)
}
