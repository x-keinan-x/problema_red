/* eslint-disable no-console */

import { DistributionChannel, Weekday } from 'domain-clean/enums'

import { dbClient } from '../db-client'
import { beneficiaryTable, type BeneficiaryInput } from '../schema/beneficiaries'
import { centerTable } from '../schema/center'
import { centerConfigurationTable, type CenterConfigurationInput } from '../schema/center-configuration'

const generateBeneficiaryData = (totalBeneficiaries: number) => {
  const women = Math.floor(totalBeneficiaries * 0.6)
  const men = totalBeneficiaries - women

  const age0to2 = Math.floor(totalBeneficiaries * 0.05)
  const age3to5 = Math.floor(totalBeneficiaries * 0.08)
  const age6to13 = Math.floor(totalBeneficiaries * 0.15)
  const age14to17 = Math.floor(totalBeneficiaries * 0.12)
  const age18to29 = Math.floor(totalBeneficiaries * 0.20)
  const age30to59 = Math.floor(totalBeneficiaries * 0.25)
  const age60Plus = totalBeneficiaries - (age0to2 + age3to5 + age6to13 + age14to17 + age18to29 + age30to59)

  return {
    men,
    women,
    age0to2,
    age3to5,
    age6to13,
    age14to17,
    age18to29,
    age30to59,
    age60Plus,
  }
}

const generateCenterConfigurationData = (centerId: string, index: number) => {
  const baseAmount = 50 + (index * 15) + Math.floor(Math.random() * 30)
  const appliesBasket = Math.random() > 0.3
  const peoplePerBasket = appliesBasket ? (2 + Math.floor(Math.random() * 4)) : 1
  const acceptsSeals = Math.random() > 0.4
  const receivesAlert = Math.random() > 0.2

  return {
    centerId,
    amountOfBeneficiary: baseAmount,
    appliesBasket,
    peoplePerBasket,
    acceptsSeals,
    receivesAlert,
    pickedUpDays: {
      [Weekday.MONDAY]: false,
      [Weekday.TUESDAY]: false,
      [Weekday.WEDNESDAY]: false,
      [Weekday.THURSDAY]: false,
      [Weekday.FRIDAY]: false,
      [Weekday.SATURDAY]: false,
      [Weekday.SUNDAY]: false,
    },
    requestsForOthers: true,
    requestsForSelf: true,
    distributionChannels: ['SAN_BERNARDO_WAREHOUSE'] as DistributionChannel[],
  }
}

const seedCenterConfigurations = async () => {
  try {
    const centers = await dbClient.select({ id: centerTable.id, name: centerTable.name }).from(centerTable)
    
    if (centers.length === 0) {
      return
    }

    const configurationsToInsert: CenterConfigurationInput[] = []
    
    for (let i = 0; i < centers.length; i++) {
      const center = centers[i]
      const configurationData: CenterConfigurationInput = generateCenterConfigurationData(center.id, i)
      configurationsToInsert.push(configurationData)
    }

    const configurations = await dbClient
      .insert(centerConfigurationTable)
      .values(configurationsToInsert)
      .returning({ id: centerConfigurationTable.id, centerId: centerConfigurationTable.centerId, amountOfBeneficiary: centerConfigurationTable.amountOfBeneficiary })

    const beneficiariesToInsert: BeneficiaryInput[] = []
    
    for (const configuration of configurations) {
      const beneficiaryData = generateBeneficiaryData(configuration.amountOfBeneficiary)
      
      beneficiariesToInsert.push({
        centerConfigurationId: configuration.id,
        ...beneficiaryData,
      })
    }

    await dbClient.insert(beneficiaryTable).values(beneficiariesToInsert)
  } catch (error) {
    console.log(`   ❌ Error in center configurations seed: ${error}`)
    throw error
  }
}

export default seedCenterConfigurations
