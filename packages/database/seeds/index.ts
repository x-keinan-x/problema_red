/* eslint-disable no-console */
import * as readline from 'node:readline'

import { dbClient } from '../db-client'
import {
  beneficiaryTable,
  centerConfigurationTable,
  centerContactTable,
  centerTable,
  descriptionTable,
  familyTable,
  foodCategoryMealTypeTupleToProductsTable,
  foodCategoryMealTypeTuple,
  offerorStoreTable,
  userToCenterTable,
  offerorTable,
  productTable,
  socialOrganizationContactTable,
  socialOrganizationRequestTable,
  socialOrganizationTable,
  offerorHistoryTable,
  offerorInteractionLogTable,
  offerorDocumentTable,
  offerorSkuTable,
  internalSkuTable,
  productDescriptionTable,
  socialOrganizationDocumentTable,
  userToSocialOrganizationTable,
  userToOfferorTable,
  scheduledStoreEntryTable,
  entryDispatchGuideTable,
  carrierTable,
  carrierTripTable,
  roleTable,
  substituteGroupToProductTable,
  substituteGroupTable,
  complementaryGroupToProductTable,
  complementaryGroupTable,
  socialOrganizationRequestHistoryTable,
  centerInventoryItemTable,
  centerConsumptionGuideTable,
  warehouseInventoryItemTable,
  offerTable,
  offerItemTable,
  centerOfferTable,
  operationDayTable,
  operationDayMealTypeDetailTable,
  internalSkuDetailTable,
  notificationTable,
  centerSupplyRequestTable,
  donationCorrelativeTable,
  donationBoxTable,
  donationBoxItemTable,
  rdtOfferTable,
  packagingTable,
  itemsGroupTable,
  offerorCertificateTable,
  entryDispatchGuideItemTable,
  inventoryAdjustmentReasonTable,
  inventoryAdjustmentTable,
  zoneTable,
  pendingDonationBoxItemTable,
  requiresSelectionItemTable,
  requiresSelectionItemAdjustmentTable,
  incomingSkuTable,
  productHistoryTable,
  recursiveModelTable,
  recursiveModelDetailTable,
} from '../schema'
import { sealTable } from '../schema/seal'
import seedCenterConfigurations from './center-configurations'
import seedCenterSupplyRequests from './center-supply-requests'
import seedDonationBoxItems from './donation-box-items'
import seedDonationBoxes from './donation-boxes'
import seedEntryDispatchGuides from './entry_dispatch_guides'
import seedEntryDispatchGuidesItems from './entry-dispatch-guides-items'
import seedFamilies from './families'
import seedFoodCategoryMealTypeTuples from './food-category-meal-type-tuples'
import seedInternalSkus from './internal-sku'
import seedInventoryAdjustmentReasons from './inventory-adjustment-reasons'
import seedItemsGroups from './items-groups'
import seedNotifications from './notifications'
import seedOfferorSkus from './offeror-skus'
import seedOfferorStores from './offeror-stores'
import seedOfferors from './offerors'
import seedPackagings from './packagings'
import seedProducts from './products'
import seedRDTBoxes from './rdt-boxes'
import seedRecursiveModelDetails from './recursive-model-details'
import seedRecursiveModels from './recursive-models'
import seedRoles from './roles'
import seedSeals from './seals'
import { seedSocialOrganizationRequestsWithUsers } from './social-organization-requests-with-users'
import seedSocialOrganizationsComplete from './social-organizations-complete'
import { seedSubstituteAndComplementaryGroups } from './substitute-complementary-groups.seed'
import seedZones from './zones'

const formatTime = (ms: number): string => {
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  if (minutes > 0) {
    return `${minutes} min ${remainingSeconds}s`
  }

  if (seconds > 0) {
    return `${seconds}s`
  }

  return `${ms}ms`
}

async function confirmPrompt(question: string): Promise<boolean> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  return new Promise((resolve) => {
    rl.question(`${question} (yes/no): `, (answer: string) => {
      rl.close()
      resolve(answer.trim().toLowerCase() === 'yes')
    })
  })
}

async function selectSeedDataSource(): Promise<'original' | 'reduced'> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  return new Promise((resolve) => {
    rl.question(
      '\nSelect data source:\n1) Original excels\n2) Reduced excels\nChoose (1 or 2): ',
      (answer: string) => {
        rl.close()

        if (answer.trim() === '2') {
          resolve('reduced')
        } else {
          resolve('original')
        }
      },
    )
  })
}

const cleanAllTables = async () => {
  const start = Date.now()
  process.stdout.write('\nStarting database cleanup...')

  try {
    await dbClient.delete(recursiveModelDetailTable)
    await dbClient.delete(recursiveModelTable)
    await dbClient.delete(zoneTable)
    await dbClient.delete(rdtOfferTable)
    await dbClient.delete(donationCorrelativeTable)
    await dbClient.delete(pendingDonationBoxItemTable)
    await dbClient.delete(donationBoxItemTable)
    await dbClient.delete(donationBoxTable)
    await dbClient.delete(centerSupplyRequestTable)
    await dbClient.delete(offerorCertificateTable)
    await dbClient.delete(notificationTable)
    await dbClient.delete(operationDayMealTypeDetailTable)
    await dbClient.delete(operationDayTable)
    await dbClient.delete(centerInventoryItemTable)
    await dbClient.delete(centerConsumptionGuideTable)
    await dbClient.delete(centerOfferTable)
    await dbClient.delete(offerItemTable)
    await dbClient.delete(offerTable)
    await dbClient.delete(substituteGroupToProductTable)
    await dbClient.delete(substituteGroupTable)
    await dbClient.delete(complementaryGroupToProductTable)
    await dbClient.delete(complementaryGroupTable)
    await dbClient.delete(foodCategoryMealTypeTupleToProductsTable)
    await dbClient.delete(foodCategoryMealTypeTuple)
    await dbClient.delete(requiresSelectionItemAdjustmentTable)
    await dbClient.delete(requiresSelectionItemTable)
    await dbClient.delete(inventoryAdjustmentTable)
    await dbClient.delete(inventoryAdjustmentReasonTable)
    await dbClient.delete(warehouseInventoryItemTable)
    await dbClient.delete(entryDispatchGuideItemTable)
    await dbClient.delete(entryDispatchGuideTable)
    await dbClient.delete(incomingSkuTable)
    await dbClient.delete(itemsGroupTable)
    await dbClient.delete(offerorSkuTable)
    await dbClient.delete(offerorDocumentTable)
    await dbClient.delete(offerorInteractionLogTable)
    await dbClient.delete(offerorHistoryTable)
    await dbClient.delete(carrierTripTable)
    await dbClient.delete(carrierTable)
    await dbClient.delete(scheduledStoreEntryTable)
    await dbClient.delete(packagingTable)
    await dbClient.delete(offerorStoreTable)
    await dbClient.delete(userToOfferorTable)
    await dbClient.delete(offerorTable)
    await dbClient.delete(beneficiaryTable)
    await dbClient.delete(centerConfigurationTable)
    await dbClient.delete(centerContactTable)
    await dbClient.delete(userToCenterTable)
    await dbClient.delete(centerTable)
    await dbClient.delete(socialOrganizationDocumentTable)
    await dbClient.delete(socialOrganizationContactTable)
    await dbClient.delete(socialOrganizationRequestHistoryTable)
    await dbClient.delete(socialOrganizationRequestTable)
    await dbClient.delete(userToSocialOrganizationTable)
    await dbClient.delete(socialOrganizationTable)
    await dbClient.delete(productDescriptionTable)
    await dbClient.delete(internalSkuDetailTable)
    await dbClient.delete(internalSkuTable)
    await dbClient.delete(productHistoryTable)
    await dbClient.delete(productTable)
    await dbClient.delete(sealTable)
    await dbClient.delete(familyTable)
    await dbClient.delete(descriptionTable)
    await dbClient.delete(roleTable)

    const elapsed = Date.now() - start
    console.log(` → database cleanup completed successfully in ${formatTime(elapsed)}\n`)
  } catch (error) {
    console.error('Error during cleanup:', error)
    throw error
  }
}

const main = async () => {
  const totalStartTime = Date.now()

  try {
    console.log('Starting database seeding process...')

    const confirmed = await confirmPrompt(
      'This will DELETE all existing data and seed fresh data. Are you sure?',
    )

    if (!confirmed) {
      console.log('Seed cancelled.')
      process.exit(0)
    }

    const seedDataSource = await selectSeedDataSource()

    console.log(`\nUsing ${seedDataSource.toUpperCase()} excel files\n`)

    await cleanAllTables()

    const runSeed = async (name: string, seedFn: () => Promise<unknown>) => {
      process.stdout.write(`Seeding ${name}...`)
      const start = Date.now()
      await seedFn()
      const elapsed = Date.now() - start
      console.log(` → ${name} seeded successfully in ${formatTime(elapsed)}`)
    }

    await runSeed('modelos recursivos', seedRecursiveModels)
    await runSeed('detalles modelos recursivos', seedRecursiveModelDetails)
    await runSeed('zones', seedZones)
    await runSeed('inventory adjustment reasons', seedInventoryAdjustmentReasons)
    await runSeed('notifications', seedNotifications)
    await runSeed('families', seedFamilies)
    await runSeed('seals', seedSeals)
    await runSeed('food category meal type tuples', seedFoodCategoryMealTypeTuples)
    await runSeed('products', seedProducts)
    await runSeed('offerors', seedOfferors)
    await runSeed('offeror stores', seedOfferorStores)
    await runSeed('RDT boxes', seedRDTBoxes)
    await runSeed('donation boxes', () => seedDonationBoxes(seedDataSource))
    await runSeed('items groups', seedItemsGroups)
    await runSeed('internal SKU', () => seedInternalSkus(seedDataSource))
    await runSeed('packagings', () => seedPackagings(seedDataSource))
    await runSeed('offeror SKUs', seedOfferorSkus)
    await runSeed('social organizations', seedSocialOrganizationsComplete)
    await runSeed('center configurations', seedCenterConfigurations)
    await runSeed('roles', seedRoles)
    await runSeed('social organization requests', seedSocialOrganizationRequestsWithUsers)
    await runSeed('substitute and complementary groups', seedSubstituteAndComplementaryGroups)
    await runSeed('donation box items', seedDonationBoxItems)
    await runSeed('entry dispatch guides', () => seedEntryDispatchGuides(seedDataSource))
    await runSeed('entry dispatch guides items', () => seedEntryDispatchGuidesItems(seedDataSource))
    await runSeed('center supply requests', seedCenterSupplyRequests)

    const totalElapsed = Date.now() - totalStartTime
    console.log(`\nDatabase seeding completed successfully in ${formatTime(totalElapsed)}`)
  } catch (error) {
    console.log(`Seed error: ${error}`)
    process.exit(1)
  }
}

main()
