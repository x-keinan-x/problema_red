import { dbClient, eq, and, inArray } from 'database'
import { CenterToCenterGroup as CenterToCenterGroupEntity } from 'domain-clean/center-to-center-group/center-to-center-group.entity'

import { centerToCenterGroupTable, CenterToCenterGroup, CenterToCenterGroupInput } from '../schema'

export const buildCenterToCenterGroup = (data: CenterToCenterGroup): CenterToCenterGroupEntity => {
  return new CenterToCenterGroupEntity(data)
}

export class CenterToCenterGroupRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async deleteManyByCenterGroupId(centerGroupId: string): Promise<void> {
    await this._context
      .delete(centerToCenterGroupTable)
      .where(eq(centerToCenterGroupTable.centerGroupId, centerGroupId))
  }

  async deleteByCenterIds(centerGroupId: string, centerIds: string[]): Promise<void> {
    await this._context
      .delete(centerToCenterGroupTable)
      .where(
        and(
          eq(centerToCenterGroupTable.centerGroupId, centerGroupId),
          inArray(centerToCenterGroupTable.centerId, centerIds),
        ),
      )
  }

  async update(centerGroupId: string, centerId: string, data: Partial<CenterToCenterGroupInput> = {}): Promise<void> {
    await this._context
      .update(centerToCenterGroupTable)
      .set(data)
      .where(
        and(
          eq(centerToCenterGroupTable.centerGroupId, centerGroupId),
          eq(centerToCenterGroupTable.centerId, centerId),
        ),
      )
  }

  async createMany(data: { centerGroupId: string; centerId: string }[]): Promise<void> {
    await this._context.insert(centerToCenterGroupTable).values(data)
  }

  async findByCenterIdsAndGroupId(centerGroupId: string, centerIds: string[]) {
    return this._context.query.centerToCenterGroupTable.findMany({
      where: and(
        eq(centerToCenterGroupTable.centerGroupId, centerGroupId),
        inArray(centerToCenterGroupTable.centerId, centerIds),
      ),
      with: {
        center: true,
      },
    })
  }
}
