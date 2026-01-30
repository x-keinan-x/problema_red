//Common data structure, key-value pairs used in forms, tables, etc
export type KeyValuePair = {
  label: string
  value: string
}

//Common data structure for sections , key-value pairs
export type DataSection = {
  title: string
  rows: KeyValuePair[]
}
