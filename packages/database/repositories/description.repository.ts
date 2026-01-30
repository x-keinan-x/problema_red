import { dbClient, asc } from 'database'
import { Description as DescriptionEntity } from 'domain-clean/description/description.entity'

import { descriptionTable, Description } from '../schema'

export const buildDescription = (data: Description): DescriptionEntity =>
  new DescriptionEntity(data)

export class DescriptionRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async list(): Promise<DescriptionEntity[]> {
    const descriptions = await this._context.query.descriptionTable.findMany({
      orderBy: asc(descriptionTable.label),
    })

    return descriptions.map(buildDescription)
  }
}
