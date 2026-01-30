import { dbClient, eq, sql } from 'database'
import { buildSupervisionVisit } from 'database/repositories'
import { SupervisionPlanning as SupervisionPlanningEntity } from 'domain-clean/supervision/supervision-planning.entity'

import {
  type SupervisionPlanningInput,
  type SupervisionPlanning,
  type SupervisionVisit,
  supervisionPlanningTable,
} from '../schema'

type SupervisionPlanningWithRelations = SupervisionPlanning & {
  supervisionVisits?: SupervisionVisit[] | null
}

export const buildSupervisionPlanning = (
  data: SupervisionPlanningWithRelations,
): SupervisionPlanningEntity => {
  return new SupervisionPlanningEntity({
    ...data,
    supervisionVisits: data.supervisionVisits
      ? data.supervisionVisits.map(buildSupervisionVisit)
      : null,
  })
}

export class SupervisionPlanningRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: SupervisionPlanningInput) {
    const [planning] = await this._context.insert(supervisionPlanningTable).values(data).returning()

    if (!planning) {
      throw new Error('Error creating supervision planning')
    }

    return buildSupervisionPlanning(planning)
  }

  async updateById(id: string, data: Partial<SupervisionPlanningInput>) {
    const [updated] = await this._context
      .update(supervisionPlanningTable)
      .set(data)
      .where(eq(supervisionPlanningTable.id, id))
      .returning()

    if (!updated) {
      throw new Error(`Error updating supervision planning with id ${id}`)
    }

    return buildSupervisionPlanning(updated)
  }

  async getById(
    id: string,
    includeRelations?: { supervisionVisits?: boolean; assignedUsers?: boolean },
  ) {
    const planning = await this._context.query.supervisionPlanningTable.findFirst({
      where: eq(supervisionPlanningTable.id, id),
      with: {
        ...(includeRelations?.supervisionVisits && {
          supervisionVisits: {
            with: {
              ...(includeRelations?.assignedUsers && { assignedUser: true }),
            },
          },
        }),
      },
    })

    if (!planning) {
      throw new Error(`Supervision planning with id ${id} not found`)
    }

    return buildSupervisionPlanning(planning)
  }

  async list(params: { limit?: number; offset?: number }): Promise<SupervisionPlanningEntity[]> {
    const { limit, offset } = params

    const supervisionPlannings = await this._context.query.supervisionPlanningTable.findMany({
      limit,
      offset,
      with: {
        supervisionVisits: {
          with: {
            center: true,
          },
        },
      },
    })

    return supervisionPlannings.map(buildSupervisionPlanning)
  }

  async listPaginated(params: { page: number; pageSize: number }): Promise<{
    supervisionPlannings: SupervisionPlanningEntity[]
    totalCount: number
  }> {
    const { page, pageSize } = params
    const offset = (page - 1) * pageSize

    const supervisionPlannings = await this.list({
      limit: pageSize,
      offset,
    })

    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(supervisionPlanningTable)

    return {
      supervisionPlannings,
      totalCount: Number(count),
    }
  }

  async listPaginatedWithVisitAndCenterAndSocialOrganization(params: {
    page: number
    pageSize: number
  }): Promise<{
    supervisionPlanningsWithRelations: SupervisionPlanningEntity[]
    totalCount: number
  }> {
    const { page, pageSize } = params
    const offset = (page - 1) * pageSize

    const supervisionPlannings = await this._context.query.supervisionPlanningTable.findMany({
      limit: pageSize,
      offset,
      with: {
        supervisionVisits: {
          with: {
            center: {
              with: {
                socialOrganization: true,
              },
            },
          },
        },
      },
    })

    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(supervisionPlanningTable)

    return {
      supervisionPlanningsWithRelations: supervisionPlannings.map(buildSupervisionPlanning),
      totalCount: Number(count),
    }
  }
}
