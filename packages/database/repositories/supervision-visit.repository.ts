import { dbClient, eq } from 'database'
import {
  buildCenter,
  buildSupervisionVisitFile,
  buildSupervisionVisitLog,
  buildUser,
} from 'database/repositories'
import { SupervisionVisit as SupervisionVisitEntity } from 'domain-clean/supervision/supervision-visit.entity'

import {
  type Center,
  type SupervisionVisitFile,
  type SupervisionVisitLog,
  type SupervisionVisit,
  type SupervisionVisitInput,
  type User,
  supervisionVisitTable,
} from '../schema'

type SupervisionVisitWithRelations = SupervisionVisit & {
  center?: Center
  assignedUser?: User | null
  files?: SupervisionVisitFile[] | null
  logs?: SupervisionVisitLog[] | null
}

export const buildSupervisionVisit = (
  data: SupervisionVisitWithRelations,
): SupervisionVisitEntity => {
  return new SupervisionVisitEntity({
    ...data,
    center: data.center ? buildCenter(data.center) : undefined,
    assignedUser: data.assignedUser ? buildUser(data.assignedUser) : null,
    files: data.files ? data.files.map(buildSupervisionVisitFile) : null,
    logs: data.logs ? data.logs.map(buildSupervisionVisitLog) : null,
  })
}

export class SupervisionVisitRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(params: SupervisionVisitInput) {
    const [visit] = await this._context.insert(supervisionVisitTable).values(params).returning()

    if (!visit) {
      throw new Error('Error creating supervision visit')
    }

    return buildSupervisionVisit(visit)
  }

  async updateById(id: string, data: Partial<SupervisionVisitInput>) {
    const [updated] = await this._context
      .update(supervisionVisitTable)
      .set(data)
      .where(eq(supervisionVisitTable.id, id))
      .returning()

    if (!updated) {
      throw new Error(`Error updating supervision visit with id ${id}`)
    }

    return buildSupervisionVisit(updated)
  }

  async getById(id: string, includeRelations?: { center?: boolean; assignedUser?: boolean }) {
    const visit = await this._context.query.supervisionVisitTable.findFirst({
      where: eq(supervisionVisitTable.id, id),
      with: {
        ...(includeRelations?.center && { center: true }),
        ...(includeRelations?.assignedUser && { assignedUser: true }),
      },
    })

    if (!visit) {
      throw new Error(`Supervision visit with id ${id} not found`)
    }

    return buildSupervisionVisit(visit)
  }
}
