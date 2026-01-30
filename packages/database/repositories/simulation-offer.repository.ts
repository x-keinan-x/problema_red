import { dbClient, buildCenter, buildOffer } from 'database'
import { SimulationOffer as SimulationOfferEntity } from 'domain-clean/simulation-offer/simulation-offer.entity'
import { eq, sql } from 'drizzle-orm'

import { offerItemTable, simulationOfferTable, SimulationOffer, Center, Offer, OfferItem } from '../schema'

type SimulationOfferWithRelations = SimulationOffer & {
  center?: Center
  offer?: Offer & {
    offerItems?: OfferItem[]
  }
}

export const buildSimulationOffer = (data: SimulationOfferWithRelations): SimulationOfferEntity => {
  return new SimulationOfferEntity({
    ...data,
    center: data.center ? buildCenter(data.center) : null,
    offer: data.offer ? buildOffer(data.offer) : null,
  })
}

export class SimulationOfferRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async listBySimulationId(simulationId: string): Promise<SimulationOfferEntity[]> {
    const simulationOffers = await this._context.query.simulationOfferTable.findMany({
      where: eq(simulationOfferTable.simulationId, simulationId),
      orderBy: (so) => [
        sql`(
          SELECT COUNT(*)
          FROM ${offerItemTable}
          WHERE ${offerItemTable.offerId} = ${so.offerId}
        ) DESC`,
      ],
      with: {
        center: true,
        offer: {
          with: {
            offerItems: true,
          },
        },
      },
    })

    return simulationOffers.map((so) => buildSimulationOffer(so))
  }
}
