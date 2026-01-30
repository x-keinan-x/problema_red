import Handlebars from 'handlebars'

export const registerHandlebarsHelpers = (): void => {
  Handlebars.registerHelper('padArray', (arr: unknown[], length: number) => {
    const padded = [...arr]

    while (padded.length < length) {
      padded.push({})
    }

    return padded
  })

  Handlebars.registerHelper('shouldShowSublocation', (current: string, index: number, array: Array<{ sublocationName: string }>) => {
    if (index === 0) return true
    const previous = array[index - 1]?.sublocationName

    return current !== previous
  })

  Handlebars.registerHelper('hasNextSameSublocation', (current: string, index: number, array: Array<{ sublocationName: string }>) => {
    const isLastRow = index === array.length - 1
    if (isLastRow) return false

    const next = array[index + 1]?.sublocationName

    return current === next
  })

  Handlebars.registerHelper('isLastRow', (index: number, array: Array<unknown>) => {
    return index === array.length - 1
  })
}
