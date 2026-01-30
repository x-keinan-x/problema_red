type MappedColumn = { id: string; value: string }

export function mapColumns<T extends { id?: string; header?: unknown }>(
  columns: T[],
): MappedColumn[] {
  return columns
    .filter((col) => !!col.id)
    .map((col) => ({
      id: col.id ?? '',
      value: String(col.header ?? ''),
    }))
}
