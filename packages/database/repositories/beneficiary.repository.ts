import { dbClient, eq } from 'database'
import {
  Beneficiary as BeneficiaryEntity,
} from 'domain-clean/beneficiary/beneficiary.entity'

import { beneficiaryTable, Beneficiary, BeneficiaryInput } from '../schema'

export const buildBeneficiary = (data: Beneficiary): BeneficiaryEntity => {
  return new BeneficiaryEntity(data)
}

export class BeneficiaryRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: BeneficiaryInput) {
    const beneficiary = await this._context.insert(beneficiaryTable).values(data).returning()

    if (!beneficiary.length) {
      throw new Error('Error in create beneficiary')
    }

    return buildBeneficiary(beneficiary[0])
  }

  async update(params: Partial<BeneficiaryInput> & { id: string }) {
    const beneficiary = await this._context
      .update(beneficiaryTable)
      .set(params)
      .where(eq(beneficiaryTable.id, params.id))
      .returning()

    if (!beneficiary.length) {
      throw new Error('Beneficiary not found')
    }

    return buildBeneficiary(beneficiary[0])
  }

  async findByCenterConfigurationId(centerConfigurationId: string) {
    const [beneficiary] = await this._context
      .select()
      .from(beneficiaryTable)
      .where(eq(beneficiaryTable.centerConfigurationId, centerConfigurationId))
      .limit(1)

    return beneficiary ? buildBeneficiary(beneficiary) : null
  }

  async upsert(data: BeneficiaryInput) {
    const [beneficiary] = await this._context
      .insert(beneficiaryTable)
      .values(data)
      .onConflictDoUpdate({
        target: [beneficiaryTable.centerConfigurationId],
        set: data
      })
      .returning()

    return buildBeneficiary(beneficiary)
  }
}
