import { dbClient, eq } from 'database'
import {
  CenterConfiguration as CenterConfigurationEntity,
} from 'domain-clean/center-configuration/center-configuration.entity'
import { DistributionChannel } from 'domain-clean/enums'

import {
  centerConfigurationTable,
  CenterConfiguration,
  CenterConfigurationInput,
  Family,
  OperationDay as OperationDaySchema,
  OperationDayMealTypeDetail as OperationDayMealTypeDetailSchema,
  OperationDayNonFoodDetail as OperationDayNonFoodDetailSchema,
  Beneficiary
} from '../schema'
import { buildBeneficiary } from './beneficiary.repository'
import { buildOperationDay } from './operation-day.repository'

export const buildCenterConfiguration = (
  data: CenterConfiguration & { 
    beneficiaries?: Beneficiary
    operationDays?: (OperationDaySchema & {
      mealTypeDetails?: OperationDayMealTypeDetailSchema[]
      nonFoodDetails?: (OperationDayNonFoodDetailSchema & {
        family?: Family
      })[]
    })[]
  },
): CenterConfigurationEntity => {
  return new CenterConfigurationEntity({
    ...data,
    beneficiaries: data.beneficiaries
      ? buildBeneficiary(data.beneficiaries)
      : null,
    distributionChannels: data.distributionChannels as DistributionChannel[],
    operationDays: data.operationDays?.map(buildOperationDay) || [],
  })
}

export class CenterConfigurationRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  async create(data: CenterConfigurationInput) {
    const configuration = await this._context.insert(centerConfigurationTable).values(data).returning()

    if (!configuration.length) {
      throw new Error('Error in create configuration')
    }

    return buildCenterConfiguration(configuration[0])
  }

  async update(params: Partial<CenterConfigurationInput> & { id: string }) {
    const configuration = await this._context
      .update(centerConfigurationTable)
      .set(params)
      .where(eq(centerConfigurationTable.id, params.id))
      .returning()

    if (!configuration.length) {
      throw new Error('Configuration not found')
    }

    return buildCenterConfiguration(configuration[0])
  }
}
