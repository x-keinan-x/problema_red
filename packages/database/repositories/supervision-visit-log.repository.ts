import { dbClient } from 'database'
import { SupervisionVisitLog as SupervisionVisitLogEntity } from 'domain-clean/supervision/supervision-visit-log.entity'

import { type SupervisionVisitLog } from '../schema'

export const buildSupervisionVisitLog = (data: SupervisionVisitLog): SupervisionVisitLogEntity => {
  return new SupervisionVisitLogEntity(data)
}

export class SupervisionVisitLogRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }
}
