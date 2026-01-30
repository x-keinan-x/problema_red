export const parseExcelDateNumber = (value: number): string => {
  const excelEpoch = new Date(Date.UTC(1899, 11, 30))
  const jsDate = new Date(excelEpoch.getTime() + value * 86400 * 1000)

  return jsDate.toISOString()
}
