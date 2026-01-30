export function dateStringToEndOfDayIso(iso: string): string {
  return iso + 'T23:59:59.999Z'
}
