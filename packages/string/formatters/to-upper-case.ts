export function toUpperCase(text: string | null | undefined): string {
  return (text ?? '').toUpperCase()
}
