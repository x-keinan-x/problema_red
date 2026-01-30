import { dbClient } from 'database'
import { SupervisionVisitFile as SupervisionVisitFileEntity } from 'domain-clean/supervision/supervision-visit-file.entity'

import { type SupervisionVisitFile } from '../schema'

export const buildSupervisionVisitFile = (
  data: SupervisionVisitFile,
): SupervisionVisitFileEntity => {
  return new SupervisionVisitFileEntity(data)
}

export class SupervisionVisitFileRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }
}
