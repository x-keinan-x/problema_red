import { dbClient, buildCenter, buildWarehouseInventoryItem } from 'database'
import { CenterConsumptionGuide as CenterConsumptionGuideEntity } from 'domain-clean/center-consumption-guide/center-consumption-guide.entity'

import { centerConsumptionGuideTable, CenterConsumptionGuide, CenterConsumptionGuideInput, Center, WarehouseInventoryItem } from '../schema'

type CenterConsumptionGuideWithRelations = CenterConsumptionGuide & {
  center?: Center
  warehouseInventoryItem?: WarehouseInventoryItem
}

export const buildCenterConsumptionGuide = (data: CenterConsumptionGuideWithRelations): CenterConsumptionGuideEntity => {
  return new CenterConsumptionGuideEntity({
    ...data,
    center: data.center ? buildCenter(data.center) : null,
    warehouseInventoryItem: data.warehouseInventoryItem ? buildWarehouseInventoryItem(data.warehouseInventoryItem) : null,
  })
}

export class CenterConsumptionGuideRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: CenterConsumptionGuideInput): Promise<CenterConsumptionGuideEntity> {
    const [centerConsumptionGuide] = await this._context
      .insert(centerConsumptionGuideTable)
      .values(data)
      .returning()

    if (!centerConsumptionGuide) {
      throw new Error('Error creating center consumption guide')
    }

    return buildCenterConsumptionGuide(centerConsumptionGuide)
  }

  async listByCenterId(params: {
    limit: number
    offset: number
    centerId: string
  }): Promise<CenterConsumptionGuideEntity[]> {
    const { limit, offset, centerId } = params

    const centerConsumptionGuides = await this._context.query.centerConsumptionGuideTable.findMany({
      limit,
      offset,
      where: (guide, { eq }) => eq(guide.centerId, centerId),
      orderBy: (guide, { asc }) => asc(guide.createdAt),
      with: {
        center: true,
        warehouseInventoryItem: {
          with: {
            SKU: true,
          },
        },
      },
    })

    return centerConsumptionGuides.map(buildCenterConsumptionGuide)
  }

  async listByDate(params: {
    date: string
  }): Promise<CenterConsumptionGuideEntity[]> {
    const { date } = params

    const centerConsumptionGuides = await this._context.query.centerConsumptionGuideTable.findMany({
      where: (guide, { sql }) => sql`DATE(${guide.consumptionDate}) = ${date}`,
      orderBy: (guide, { asc }) => asc(guide.createdAt),
      with: {
        center: true,
        warehouseInventoryItem: {
          with: {
            SKU: true,
          },
        },
      },
    })

    return centerConsumptionGuides.map(buildCenterConsumptionGuide)
  }
}
