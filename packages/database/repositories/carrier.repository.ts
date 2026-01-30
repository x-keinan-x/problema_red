
import { dbClient } from 'database'
import { Carrier as CarrierEntity } from 'domain-clean/carrier/carrier.entity'
import { eq, and } from 'drizzle-orm'

import { carrierTable, Carrier, Offeror } from '../schema'
import { buildOfferor } from './offeror.repository'

type CarrierWithRelations = Carrier & {
  offeror?: Offeror | null
}

export const buildCarrier = (data: CarrierWithRelations): CarrierEntity => {  
  return new CarrierEntity({
    ...data,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
  })
}

export class CarrierRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: { name: string; offerorId: string }) {
    const [carrier] = await this._context
      .insert(carrierTable)
      .values(data)
      .returning()

    return buildCarrier(carrier)
  }

  async findByOfferorIdAndName(offerorId: string, name: string) {
    const [carrier] = await this._context
      .select()
      .from(carrierTable)
      .where(and(eq(carrierTable.offerorId, offerorId), eq(carrierTable.name, name)))
      .limit(1)

    return carrier ? buildCarrier(carrier) : null
  }
}
