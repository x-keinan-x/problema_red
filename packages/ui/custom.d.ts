import '@tanstack/react-table'
declare module '*.svg' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
  const content: any
  export default content
}

declare module '*.png' {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
  const content: any
  export default value
}

declare module '@tanstack/react-table' {
  interface ColumnMeta {
    sticky?: 'left' | 'right'
    stickyOffset?: number
    borderLeft?: boolean
    sortBy?: string
    rowSpan?: boolean
  }
}
