import { dbClient, eq, buildUser, sql, and, gte, lte, ilike, buildOfferor } from 'database'
import { OfferorCertificateStatus } from 'domain-clean/enums'
import { OfferorCertificate as OfferorCertificateEntity } from 'domain-clean/offeror-certificate/offeror-certificate.entity'

import { 
  offerorCertificateTable, 
  OfferorCertificate,
  OfferorCertificateInput,
  OfferorCertificateUpdate,
  User,
  Offeror,
} from '../schema'

type OfferorCertificateWithRelations = OfferorCertificate & {
  createdByUser?: User
  offeror?: Offeror
}

export const buildOfferorCertificate = (data: OfferorCertificateWithRelations): OfferorCertificateEntity => {
  return new OfferorCertificateEntity({
    ...data,
    status: data.status as OfferorCertificateStatus,
    createdByUser: data.createdByUser ? buildUser(data.createdByUser) : null,
    offeror: data.offeror ? buildOfferor(data.offeror) : null,
  })
}

export class OfferorCertificateRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async getById(id: string): Promise<OfferorCertificateEntity | null> {
    const offerorCertificate = await this._context.query.offerorCertificateTable.findFirst({
      where: eq(offerorCertificateTable.id, id),
    })

    return offerorCertificate ? buildOfferorCertificate(offerorCertificate) : null
  }

  async create(data: OfferorCertificateInput): Promise<OfferorCertificateEntity> {
    const [offerorCertificate] = await this._context.insert(offerorCertificateTable).values(data).returning()

    if (!offerorCertificate) {
      throw new Error('Error creating offeror certificate')
    }

    return buildOfferorCertificate(offerorCertificate)
  }

  async update(data: OfferorCertificateUpdate): Promise<OfferorCertificateEntity> {
    const [offerorCertificate] = await this._context.update(offerorCertificateTable).set(data).where(eq(offerorCertificateTable.id, data.id)).returning()

    if (!offerorCertificate) {
      throw new Error('Error updating offeror certificate')
    }

    return buildOfferorCertificate(offerorCertificate)
  }

  async findById(id: string): Promise<OfferorCertificateEntity | null> {
    const offerorCertificate = await this._context.query.offerorCertificateTable.findFirst({
      where: eq(offerorCertificateTable.id, id),
    })

    return offerorCertificate ? buildOfferorCertificate(offerorCertificate) : null
  }

  private buildWhereClause(filters?: {
    from?: string
    search?: string
    until?: string
  }) {
    const {
      from,
      search,
      until,
    } = filters ?? {}

    return and(
      from ? gte(offerorCertificateTable.createdAt, from) : undefined,
      until ? lte(offerorCertificateTable.createdAt, until) : undefined,
      search ? ilike(sql`${offerorCertificateTable.certificateNumber}::text`, `${search}`) : undefined,
    )
  }

  async list(params: {
    limit?: number
    offset?: number
    filters?: {
      from?: string
      search?: string
      until?: string
    }
    includeRelations?: {
      offeror?: boolean
      createdByUser?: boolean
    }
  }): Promise<OfferorCertificateEntity[]> {
    const { limit, offset, filters, includeRelations } = params

    const offerorCertificates = await this._context.query.offerorCertificateTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (certificate, { desc }) => [desc(certificate.createdAt)],
      with: {
        offeror: includeRelations?.offeror ? true : undefined,
        createdByUser: includeRelations?.createdByUser ? true : undefined,
      },
    })

    return offerorCertificates.map(buildOfferorCertificate)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      from?: string
      search?: string
      until?: string
    }
    includeRelations?: {
      offeror?: boolean
      createdByUser?: boolean
    }
  }): Promise<{
    offerorCertificates: OfferorCertificateEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const offerorCertificates = await this.list({
      limit: pageSize,
      offset,
      filters,
      includeRelations,
    })

    const totalCount = await this.count({ filters })

    return {
      offerorCertificates,
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      from?: string
      search?: string
      until?: string
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(offerorCertificateTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }
}
