import { write, utils } from 'xlsx-js-style'

interface CreateExcelFileWithHeadersArgs {
  columnsMapping: Record<string, string>
  results: Record<string, string | number | null | Date>[]
  filename: string
}

export const createExcelFileWithHeaders = ({
  columnsMapping,
  results,
  filename,
}: CreateExcelFileWithHeadersArgs) => {
  const workbook = utils.book_new()

  const headerRows = Object.values(columnsMapping).map((header) => {
    return {
      v: header,
      s: {
        font: { bold: true },
        border: {
          bottom: { style: 'thin' },
          left: { style: 'thin' },
          right: { style: 'thin' },
        },
      },
    }
  })
  const worksheet = utils.aoa_to_sheet([headerRows])

  const dataRows = results.map((row) => {
    return Object.keys(columnsMapping).map((key) => row[key as keyof typeof row] ?? '')
  })

  utils.sheet_add_aoa(worksheet, dataRows, { origin: 'A2' })

  const colWidths = Object.keys(columnsMapping).map((key) => {
    const header = columnsMapping[key]
    const columnValues = results.map((row) => {
      const value = row[key as keyof typeof row]

      return value != null ? String(value) : ''
    })
    
    const maxLength = Math.max(
      header.length,
      ...columnValues.map((val) => val.length),
      15
    )
    
    return { wch: Math.min(maxLength + 2, 50) }
  })
  
  worksheet['!cols'] = colWidths

  utils.book_append_sheet(workbook, worksheet)

  const encoding = 'base64'
  const excelBuffer = write(workbook, { type: 'buffer', bookType: 'xlsx' })
  const fileContentBase64 = excelBuffer.toString(encoding)

  return {
    content: fileContentBase64,
    filename,
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    encoding,
  }
}
