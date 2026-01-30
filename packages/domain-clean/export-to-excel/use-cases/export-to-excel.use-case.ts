import { createExcelFileWithHeaders } from 'excel-manager'
import { convertToPlainObject } from 'utils'

import { ExportableEntity } from '../../enums'
import { columnsMapper } from '../mappers/columns-mapper'
import { dataMapper } from '../mappers/data-mapper'
import { repositoriesMapper } from '../mappers/repositories-mapper'
import { tablesMapper } from '../mappers/tables-mapper'

export interface ExportToExcelUseCaseParams {
  entity: ExportableEntity
  filters?: Record<string, unknown>
}

export const exportToExcelUseCase = async ({
  entity,
  filters,
}: ExportToExcelUseCaseParams) => {
  const repository = repositoriesMapper[entity]
  const table = tablesMapper[entity]
  const columnsMapping = columnsMapper[entity]
  const entityDataMapper = dataMapper[entity]

  if (!repository || !table) {
    throw new Error(`Entity ${entity} not supported for export`)
  }

  const data = await repository.list({ filters })
  const dataPlain = data.map((item) => convertToPlainObject(item))
  const dataTranslated = dataPlain.map((item) => (entityDataMapper)(item))

  const date = new Date().toISOString().split('T')[0]
  const finalFilename = `${entity}-${date}.xlsx`

  const result = createExcelFileWithHeaders({
    columnsMapping,
    results: dataTranslated,
    filename: finalFilename,
  })

  return result
}
