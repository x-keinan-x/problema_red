import { randomUUID } from 'crypto'
import { parseExcelDateNumber } from 'dates/formatters'
import { DistributionChannel, AdjustmentType } from 'domain-clean/enums'
import { sql, eq } from 'drizzle-orm'
import path from 'path'
import * as XLSX from 'xlsx'

import { dbClient } from '../db-client'
import {
  entryDispatchGuideItemTable,
  entryDispatchGuideTable,
  internalSkuTable,
  inventoryAdjustmentReasonTable,
  inventoryAdjustmentTable,
  itemsGroupTable,
  packagingTable,
  requiresSelectionItemTable,
  warehouseInventoryItemTable,
  warehouseLocationTable,
  warehouseSublocationTable,
} from '../schema'
import { EXCEL_PATHS, SeedDataSource } from './seed-config'
import { chunkArray } from './utils/chunk-array'

const CHUNK_SIZE = 500

const seedEntryDispatchGuidesItems = async (source: SeedDataSource) => {
  const [defaultLocation] = await dbClient
    .insert(warehouseLocationTable)
    .values({
      name: 'Sin ubicación',
      abbreviation: 'SU',
      isActive: true,
    })
    .returning({ id: warehouseLocationTable.id })

  if (!defaultLocation) {
    throw new Error('Error creating default warehouse location')
  }

  const [defaultSublocation] = await dbClient
    .insert(warehouseSublocationTable)
    .values({
      name: 'Sin ubicación',
      abbreviation: 'SU',
      warehouseLocationId: defaultLocation.id,
      isActive: true,
    })
    .returning({ id: warehouseSublocationTable.id })

  if (!defaultSublocation) {
    throw new Error('Error creating default warehouse sublocation')
  }

  const excelPath = EXCEL_PATHS.entryDispatchGuideItem[source]

  const defaultSublocationId = defaultSublocation.id
  const filePath = path.join(__dirname, excelPath)
  const workbook = XLSX.readFile(filePath)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const jsonData = XLSX.utils.sheet_to_json(sheet) as any[]

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const entryDispatchGuidesItemsToInsert: any[] = []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const requiresSelectionItemsToInsert: any[] = []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const warehouseInventoryItemsToInsert: any[] = []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const negativeAdjustmentsToInsert: any[] = []

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const positiveAdjustmentsToInsert: any[] = []

  const entryDispatchGuides = await dbClient
    .select({
      id: entryDispatchGuideTable.id,
      displayId: entryDispatchGuideTable.displayId,
    })
    .from(entryDispatchGuideTable)
  const entryDispatchGuidesMap = new Map<number, string>(
    entryDispatchGuides.map((o) => [Number(o.displayId), o.id]),
  )

  const internalSkus = await dbClient
    .select({
      id: internalSkuTable.id,
      code: internalSkuTable.code,
    })
    .from(internalSkuTable)
  const internalSkuMap = new Map<number, string>(internalSkus.map((o) => [Number(o.code), o.id]))

  const packagings = await dbClient
    .select({
      id: packagingTable.id,
      displayId: packagingTable.displayId,
    })
    .from(packagingTable)
  const packagingMap = new Map<number, string>(packagings.map((o) => [Number(o.displayId), o.id]))

  const itemsGroups = await dbClient
    .select({
      id: itemsGroupTable.id,
      displayId: itemsGroupTable.displayId,
    })
    .from(itemsGroupTable)
  const itemsGroupMap = new Map<number, string>(itemsGroups.map((o) => [Number(o.displayId), o.id]))

  const negativeInventoryAdjustmentReasons = await dbClient
    .select({
      id: inventoryAdjustmentReasonTable.id,
    })
    .from(inventoryAdjustmentReasonTable)
    .where(eq(inventoryAdjustmentReasonTable.adjustmentType, AdjustmentType.NEGATIVE))

  const positiveInventoryAdjustmentReasons = await dbClient
    .select({
      id: inventoryAdjustmentReasonTable.id,
    })
    .from(inventoryAdjustmentReasonTable)
    .where(eq(inventoryAdjustmentReasonTable.adjustmentType, AdjustmentType.POSITIVE))

  for (const row of jsonData) {
    const entryDispatchGuideDisplayId = Number(row.gdd_corr)
    const entryDispatchGuideId = entryDispatchGuidesMap.get(entryDispatchGuideDisplayId)

    const internalSkuCode = Number(row.sku_cod)
    const internalSkuId = internalSkuMap.get(internalSkuCode)

    const packagingDisplayId = Number(row.fes_corr)
    const packagingId = packagingMap.get(packagingDisplayId)

    const itemsGroupDisplayId = Number(row.pal_cod)
    const itemsGroupId = itemsGroupMap.get(itemsGroupDisplayId)

    if (!entryDispatchGuideId) continue
    if (!internalSkuId) continue
    if (!packagingId) continue

    const entryDispatchGuideItemId = randomUUID()
    const warehouseInventoryItemId = randomUUID()

    const requiresSelection = Number(row.gdt_flg_requiere_selec) === 1 ? true : false

    if (!requiresSelection) {
      entryDispatchGuidesItemsToInsert.push({
        id: entryDispatchGuideItemId,
        entryDispatchGuideId,
        displayId: Number(row.gdt_corr),
        internalSkuId,
        packagingId,
        itemsGroupId: itemsGroupId ?? undefined,
        quantity: Number(row.gdt_cant_guia),
        expirationDate: parseExcelDateNumber(row.gdt_fch_venc),
        unitPrice: Number(row.gdt_precio_unitario),
        weight: 0,
      })

      warehouseInventoryItemsToInsert.push({
        id: warehouseInventoryItemId,
        entryDispatchGuideItemId,
        SKUId: internalSkuId,
        warehouseSublocationId: defaultSublocationId,
        quantity: Number(row.gdt_cant_guia),
        availableQuantity: Number(row.gdt_cant_guia),
        reservedQuantity: 0,
        assignedQuantity: 0,
        exitChannel: DistributionChannel.SAN_BERNARDO_WAREHOUSE,
      })

      const randomNegativeReason =
        negativeInventoryAdjustmentReasons[
          Math.floor(Math.random() * negativeInventoryAdjustmentReasons.length)
        ].id

      const randomPositiveReason =
        positiveInventoryAdjustmentReasons[
          Math.floor(Math.random() * positiveInventoryAdjustmentReasons.length)
        ].id

      negativeAdjustmentsToInsert.push({
        warehouseInventoryItemId,
        inventoryAdjustmentReasonId: randomNegativeReason,
        quantity: 1,
        adjustmentType: AdjustmentType.NEGATIVE,
      })

      positiveAdjustmentsToInsert.push({
        warehouseInventoryItemId,
        inventoryAdjustmentReasonId: randomPositiveReason,
        quantity: 1,
        adjustmentType: AdjustmentType.POSITIVE,
      })
    } else {
      requiresSelectionItemsToInsert.push({
        id: entryDispatchGuideItemId,
        entryDispatchGuideId,
        internalSkuId,
        unitPrice: Number(row.gdt_precio_unitario),
        displayId: Number(row.gdt_corr),
        quantity: Number(row.gdt_cant_guia),
        expirationDate: parseExcelDateNumber(row.gdt_fch_venc),
      })
    }
  }

  await dbClient.transaction(async (tx) => {
    for (const chunk of chunkArray(entryDispatchGuidesItemsToInsert, CHUNK_SIZE)) {
      await tx.insert(entryDispatchGuideItemTable).values(chunk)
    }

    for (const chunk of chunkArray(warehouseInventoryItemsToInsert, CHUNK_SIZE)) {
      await tx.insert(warehouseInventoryItemTable).values(chunk).onConflictDoNothing()
    }

    for (const chunk of chunkArray(negativeAdjustmentsToInsert, CHUNK_SIZE)) {
      await tx.insert(inventoryAdjustmentTable).values(chunk)
    }

    for (const chunk of chunkArray(positiveAdjustmentsToInsert, CHUNK_SIZE)) {
      await tx.insert(inventoryAdjustmentTable).values(chunk)
    }

    for (const chunk of chunkArray(requiresSelectionItemsToInsert, CHUNK_SIZE)) {
      await tx.insert(requiresSelectionItemTable).values(chunk)
    }

    await tx.execute(
      sql.raw(
        `ALTER TABLE warehouse_inventory_items ALTER COLUMN warehouse_sublocation_id SET DEFAULT '${defaultSublocationId}'::uuid`,
      ),
    )
  })
}

const seed = async (source: SeedDataSource) => {
  await seedEntryDispatchGuidesItems(source)
}

export default seed
