import { dbClient, buildOffer, buildExitDispatchGuide, eq } from 'database'
import { WarehouseExitDispatchGuide as WarehouseExitDispatchGuideEntity } from 'domain-clean/warehouse-exit-dispatch-guide/warehouse-exit-dispatch-guide.entity'

import { warehouseExitDispatchGuideTable, Offer, ExitDispatchGuide, WarehouseExitDispatchGuideInput, WarehouseExitDispatchGuide } from '../schema'

type WarehouseExitDispatchGuideWithRelations = WarehouseExitDispatchGuide & {
  offer?: Offer
  exitDispatchGuide?: ExitDispatchGuide
}

export const buildWarehouseExitDispatchGuide = (data: WarehouseExitDispatchGuideWithRelations): WarehouseExitDispatchGuideEntity => {  
  return new WarehouseExitDispatchGuideEntity({
    ...data,
    offer: data.offer ? buildOffer(data.offer) : null,
    exitDispatchGuide: data.exitDispatchGuide ? buildExitDispatchGuide(data.exitDispatchGuide) : null,
  })
}

export class WarehouseExitDispatchGuideRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: WarehouseExitDispatchGuideInput) {
    const [warehouseExitDispatchGuide] = await this._context
      .insert(warehouseExitDispatchGuideTable)
      .values(data)
      .returning()

    return buildWarehouseExitDispatchGuide(warehouseExitDispatchGuide)
  }

  async getByExitDispatchGuideId(exitDispatchGuideId: string): Promise<WarehouseExitDispatchGuideEntity | null> {
    const warehouseExitDispatchGuide = await this._context.query.warehouseExitDispatchGuideTable.findFirst({
      where: eq(warehouseExitDispatchGuideTable.exitDispatchGuideId, exitDispatchGuideId),
      with: {
        offer: {
          with: {
            offerItems: true,
          },
        },
      },
    })

    if (!warehouseExitDispatchGuide) {
      return null
    }

    return buildWarehouseExitDispatchGuide(warehouseExitDispatchGuide)
  }
}
