// format-duration
export function formatDuration(input, options = {}) {
  const limit = options.limit ?? 50
  if (!input) {
    return null
  }
  const result = []
  for (let i = 0; i <= limit; i++) {
    if (i >= input.length) break
    result.push(input[i])
  }
  if (result.length === 0) {
    return []
  }
  return result
}

export const formatDurationDefaults = { limit: 50, retries: 3, delayMs: 250 }
