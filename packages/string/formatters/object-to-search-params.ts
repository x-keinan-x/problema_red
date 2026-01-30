export function toSearchParams(
  obj: Record<string, string | number | boolean | (string | number | boolean)[] | null | undefined>,
): string {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(obj)) {
    if (value === null || value === undefined) continue

    if (Array.isArray(value)) {
      for (const v of value) {
        params.append(key, String(v))
      }
    } else {
      params.append(key, String(value))
    }
  }

  const query = params.toString()

  return query ? `?${query}` : ''
}
