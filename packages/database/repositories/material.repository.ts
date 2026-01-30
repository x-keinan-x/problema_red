import { dbClient, eq, sql, and, isNull } from 'database'
import { ContainerMaterial } from 'domain-clean/enums'
import { Material as MaterialEntity } from 'domain-clean/material/material.entity'

import { materialTable, Material as MaterialSchema, MaterialInput, MaterialUpdate } from '../schema'

export const buildMaterial = (data: MaterialSchema): MaterialEntity => {
  return new MaterialEntity({
    ...data,
    containerMaterial: data.containerMaterial as ContainerMaterial,
  })
}

export class MaterialRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause() {
    return and(isNull(materialTable.deletedAt))
  }

  async list(params: { limit?: number; offset?: number }): Promise<MaterialEntity[]> {
    const { limit, offset } = params

    const materials = await this._context.query.materialTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(),
      orderBy: (material, { desc }) => desc(material.createdAt),
    })

    return materials.map(buildMaterial)
  }

  async listPaginated(params: { page: number; pageSize: number }): Promise<{
    materials: MaterialEntity[]
    totalCount: number
  }> {
    const { page, pageSize } = params
    const offset = (page - 1) * pageSize

    const materials = await this.list({
      limit: pageSize,
      offset,
    })

    const totalCount = await this.count()

    return {
      materials,
      totalCount,
    }
  }

  async count(): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(materialTable)
      .where(this.buildWhereClause())

    return Number(count)
  }

  async create(data: MaterialInput): Promise<MaterialEntity> {
    const [material] = await this._context.insert(materialTable).values(data).returning()

    if (!material) {
      throw new Error('Error creating material')
    }

    return buildMaterial(material)
  }

  async createMany(data: MaterialInput[]) {
    if (!data.length) return []

    const inserted = await this._context.insert(materialTable).values(data).returning()

    return inserted
  }

  async update(params: MaterialUpdate): Promise<MaterialEntity> {
    const material = await this._context
      .update(materialTable)
      .set(params)
      .where(eq(materialTable.id, params.id))
      .returning()

    if (!material) {
      throw new Error('Material not found')
    }

    return buildMaterial(material[0])
  }
}
