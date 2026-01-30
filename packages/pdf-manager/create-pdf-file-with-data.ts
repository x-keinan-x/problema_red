import Handlebars from 'handlebars'
import puppeteer from 'puppeteer'

import { registerHandlebarsHelpers } from './handlebars-helpers'

export const createPdfFileWithData = async (template: string, params: Record<string, unknown>, filename: string): Promise<File> => {
  registerHandlebarsHelpers()

  const html = Handlebars.compile(template)(params)

  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  await page.setContent(html, { waitUntil: 'networkidle0' })

  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '20mm', bottom: '20mm', left: '12mm', right: '12mm' },
  })

  await browser.close()

  const file = new File([Buffer.from(pdfBuffer)], filename, { type: 'application/pdf' })

  return file
}
