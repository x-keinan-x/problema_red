import { dbClient, buildCenter } from 'database'
import { ExitDispatchGuideType } from 'domain-clean/enums'
import { ExitDispatchGuide as ExitDispatchGuideEntity } from 'domain-clean/exit-dispatch-guide/exit-dispatch-guide.entity'

import { Center } from '../schema/center'
import {
  ExitDispatchGuide,
  ExitDispatchGuideInput,
  exitDispatchGuideTable,
} from '../schema/exit-dispatch-guide'

type ExitDispatchGuideWithRelations = ExitDispatchGuide & {
  center?: Center | null
}

export const buildExitDispatchGuide = (
  data: ExitDispatchGuideWithRelations,
): ExitDispatchGuideEntity => {
  return new ExitDispatchGuideEntity({
    ...data,
    type: data.type as ExitDispatchGuideType,
    center: data.center ? buildCenter(data.center) : null,
  })
}

export class ExitDispatchGuideRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: ExitDispatchGuideInput) {
    const [exitDispatchGuide] = await this._context
      .insert(exitDispatchGuideTable)
      .values(data)
      .returning()

    return buildExitDispatchGuide(exitDispatchGuide)
  }

  async findByNumber(guideNumber: number): Promise<ExitDispatchGuideEntity | null> {
    const exitDispatchGuide = await this._context.query.exitDispatchGuideTable.findFirst({
      where: (guide, { eq }) => eq(guide.guideNumber, guideNumber),
    })

    return exitDispatchGuide ? buildExitDispatchGuide(exitDispatchGuide) : null
  }
}
