/* eslint-disable no-console */

import { eq, inArray } from 'drizzle-orm'

import { dbClient } from '../db-client'
import {
  complementaryGroupTable,
  complementaryGroupToProductTable,
  productTable,
  substituteGroupTable,
  substituteGroupToProductTable,
} from '../schema'

const COMPLEMENTARY_MAP: Record<string, string[]> = {
  'SALSAS Y ADEREZOS': ['Aderezos', 'Aderezos 2', 'Aceite', 'Aceite 2'],
  BEBIDAS: ['Bebida energizante en polvo', 'Bebida energizante líquida', 'Bebida', 'Bebida 2'],
  'GRUPO SIN PRODUCTOS': [],
}

const SUBSTITUTE_MAP: Record<string, string[]> = {
  DETERGENTES: [
    'Detergente en polvo',
    'Detergente líquido',
    'Detergente líquido concentrado',
    'Pack Detergente',
  ],
  'PROTECCIÓN HIGIÉNICA FEMENINA': ['Tampones', 'Toallas higiénicas'],
  JABONES: [
    'Jabón líquido',
    'Jabón en barra',
    'Gel de ducha',
    'Jabón líquido 2',
    'Jabón en barra 2',
  ],
  DESINFECTANTES: ['Toallas desinfectantes', 'Toallitas desinfectantes', 'Wipes'],
  QUITAMANCHAS: ['Quitamanchas líquido', 'Quitamanchas en polvo'],
  SUAVIZANTES: ['Suavizante en polvo', 'Suavizante líquido', 'Suavizante líquido concentrado'],
  'GRUPO SIN PRODUCTOS': [],
}

export const seedSubstituteAndComplementaryGroups = async () => {
  const substituteGroups = [
    { name: 'DETERGENTES' },
    { name: 'PROTECCIÓN HIGIÉNICA FEMENINA' },
    { name: 'JABONES' },
    { name: 'DESINFECTANTES' },
    { name: 'QUITAMANCHAS' },
    { name: 'SUAVIZANTES' },
    { name: 'GRUPO SIN PRODUCTOS' },
  ]

  const complementaryGroups = [
    { name: 'SALSAS Y ADEREZOS' },
    { name: 'BEBIDAS' },
    { name: 'GRUPO SIN PRODUCTOS' },
  ]

  try {
    const insertedSubstituteGroups = await dbClient
      .insert(substituteGroupTable)
      .values(substituteGroups)
      .returning()

    const insertedComplementaryGroups = await dbClient
      .insert(complementaryGroupTable)
      .values(complementaryGroups)
      .returning()

    // Mappear los grupos con los productos
    // SUSTITUTOS
    const subsitituteGroupNames = Object.keys(SUBSTITUTE_MAP)
    const existingSubstituteGroups = await dbClient
      .select()
      .from(substituteGroupTable)
      .where(inArray(substituteGroupTable.name, subsitituteGroupNames))

    const substituteGroupIdByName = new Map<string, string>()
    for (const g of existingSubstituteGroups) substituteGroupIdByName.set(g.name, g.id)

    const notFoundSubstituteGroups: string[] = []
    const notFoundSubstituteProducts: Array<{ group: string; query: string }> = []

    await dbClient.transaction(async (tx) => {
      for (const groupName of subsitituteGroupNames) {
        const groupId = substituteGroupIdByName.get(groupName)
        if (!groupId) {
          notFoundSubstituteGroups.push(groupName)
          continue
        }

        const queries = SUBSTITUTE_MAP[groupName] ?? []
        for (const q of queries) {
          if (!q?.trim()) continue

          const whereClause = eq(productTable.name, q.trim())

          const products = await tx.select().from(productTable).where(whereClause)

          if (!products.length) {
            notFoundSubstituteProducts.push({ group: groupName, query: q })
            continue
          }

          await tx
            .insert(substituteGroupToProductTable)
            .values(products.map((p) => ({ substituteGroupId: groupId, productId: p.id })))
            .onConflictDoNothing()
        }
      }
    })

    const complementaryGroupNames = Object.keys(COMPLEMENTARY_MAP)
    const existingComplementaryGroups = await dbClient
      .select()
      .from(complementaryGroupTable)
      .where(inArray(complementaryGroupTable.name, complementaryGroupNames))

    const complementaryGroupIdByName = new Map<string, string>()
    for (const g of existingComplementaryGroups) complementaryGroupIdByName.set(g.name, g.id)

    const notFoundComplementaryGroups: string[] = []
    const notFoundComplementaryProducts: Array<{ group: string; query: string }> = []

    await dbClient.transaction(async (tx) => {
      for (const groupName of complementaryGroupNames) {
        const groupId = complementaryGroupIdByName.get(groupName)
        if (!groupId) {
          notFoundComplementaryGroups.push(groupName)
          continue
        }

        const queries = COMPLEMENTARY_MAP[groupName] ?? []
        for (const q of queries) {
          if (!q?.trim()) continue

          const whereClause = eq(productTable.name, q.trim())

          const products = await tx.select().from(productTable).where(whereClause)

          if (!products.length) {
            notFoundComplementaryProducts.push({ group: groupName, query: q })
            continue
          }

          await tx
            .insert(complementaryGroupToProductTable)
            .values(products.map((p) => ({ complementaryGroupId: groupId, productId: p.id })))
            .onConflictDoNothing()
        }
      }
    })

    return {
      substituteGroups: insertedSubstituteGroups,
      complementaryGroups: insertedComplementaryGroups,
    }
  } catch (error) {
    console.error('❌ Error seeding substitute and complementary groups:', error)
    throw error
  }
}

if (require.main === module) {
  seedSubstituteAndComplementaryGroups()
    .then(() => {
      process.exit(0)
    })
    .catch((error) => {
      console.error('Seed failed:', error)
      process.exit(1)
    })
}
