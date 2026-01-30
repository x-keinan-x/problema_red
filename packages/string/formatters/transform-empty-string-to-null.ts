export const transformEmptyStringsToNull = <T extends object>(data: T): T => {
  const transformed = { ...data }

  Object.keys(transformed).forEach((key) => {
    if (transformed[key as keyof T] === '') {
      transformed[key as keyof T] = null as T[keyof T]
    }
  })

  return transformed
}
