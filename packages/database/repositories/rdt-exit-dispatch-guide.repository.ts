import { dbClient, buildRDTOffer, buildExitDispatchGuide, eq } from 'database'
import { RDTExitDispatchGuide as RDTExitDispatchGuideEntity } from 'domain-clean/rdt-exit-dispatch-guide/rdt-exit-dispatch-guide.entity'

import { rdtExitDispatchGuideTable, RDTOffer, ExitDispatchGuide, RDTExitDispatchGuideInput, RDTExitDispatchGuide } from '../schema'

type RDTExitDispatchGuideWithRelations = RDTExitDispatchGuide & {
  rdtOffer?: RDTOffer
  exitDispatchGuide?: ExitDispatchGuide
}

export const buildRDTExitDispatchGuide = (data: RDTExitDispatchGuideWithRelations): RDTExitDispatchGuideEntity => {  
  return new RDTExitDispatchGuideEntity({
    ...data,
    rdtOffer: data.rdtOffer ? buildRDTOffer(data.rdtOffer) : null,
    exitDispatchGuide: data.exitDispatchGuide ? buildExitDispatchGuide(data.exitDispatchGuide) : null,
  })
}

export class RDTExitDispatchGuideRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: RDTExitDispatchGuideInput) {
    const [rdtExitDispatchGuide] = await this._context
      .insert(rdtExitDispatchGuideTable)
      .values(data)
      .returning()

    return buildRDTExitDispatchGuide(rdtExitDispatchGuide)
  }

  async getByExitDispatchGuideId(exitDispatchGuideId: string): Promise<RDTExitDispatchGuideEntity | null> {
    const rdtExitDispatchGuide = await this._context.query.rdtExitDispatchGuideTable.findFirst({
      where: eq(rdtExitDispatchGuideTable.exitDispatchGuideId, exitDispatchGuideId),
      with: {
        rdtOffer: {
          with: {
            donationCorrelative: {
              with: {
                donationBoxes: true,
              },
            },
          },
        },
      },
    })

    if (!rdtExitDispatchGuide) {
      return null
    }

    return buildRDTExitDispatchGuide(rdtExitDispatchGuide)
  }
}
