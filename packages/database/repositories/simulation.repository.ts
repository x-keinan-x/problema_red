import { dbClient, ilike, and, inArray, sql, gte, lte, buildUser } from 'database'
import { dateStringToEndOfDayIso } from 'dates'
import { SimulationStatus, SimulationType } from 'domain-clean/enums'
import { Simulation as SimulationEntity } from 'domain-clean/simulation/simulation.entity'

import {
  Simulation,
  SimulationInput,
  User,
  simulationTable,
} from '../schema'
import { calculatePagination } from '../utils/calculate-pagination'

type SimulationWithRelations = Simulation & {
  createdBy?: User
}

export const buildSimulation = (data: SimulationWithRelations): SimulationEntity => {
  return new SimulationEntity({
    ...data,
    status: data.status as SimulationStatus,
    type: data.type as SimulationType,
    createdByUser: data.createdBy ? buildUser(data.createdBy) : null,
  })
}

export class SimulationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    search?: string;
    status?: SimulationStatus[];
    type?: SimulationType[];
    from?: string;
    until?: string;
  }) {
    const { search, status, type, from, until } = filters ?? {}

    return and(
      search ? ilike(simulationTable.name, `%${search}%`) : undefined,
      status?.length ? inArray(simulationTable.status, status) : undefined,
      type?.length ? inArray(simulationTable.type, type) : undefined,
      from ? gte(simulationTable.createdAt, from) : undefined,
      until ? lte(simulationTable.createdAt, dateStringToEndOfDayIso(until)) : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      search?: string;
      status?: SimulationStatus[];
      type?: SimulationType[];
      from?: string;
      until?: string;
    }
  }): Promise<SimulationEntity[]> {
    const { limit, offset, filters } = params
    const where = this.buildWhereClause(filters)

    const simulations = await this._context.query.simulationTable.findMany({
      where,
      limit,
      offset,
      with: {
        createdBy: true,
      },
      orderBy: (simulation, { desc }) => [desc(simulation.createdAt)],
    })

    return simulations.map((simulation) => buildSimulation(simulation))
  }

  async count(params: { filters?: {
    search?: string;
    status?: SimulationStatus[];
    type?: SimulationType[];
    from?: string;
    until?: string;
  } }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(simulationTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      search?: string;
      status?: SimulationStatus[];
      type?: SimulationType[];
      from?: string;
      until?: string;
    }
  }) {
    const { filters, page, pageSize } = params
    const { limit, offset } = calculatePagination({ page, pageSize })

    const simulations = await this.list({ limit, offset, filters })
    const totalCount = await this.count({ filters })

    return { simulations, totalCount }
  }

  async create(data: SimulationInput) {
    const [simulation] = await this._context.insert(simulationTable).values(data).returning()

    if (!simulation) {
      throw new Error('Error in create simulation')
    }

    return buildSimulation(simulation)
  }
}
