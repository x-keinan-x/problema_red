export type SeedDataSource = 'original' | 'reduced'

export const EXCEL_PATHS = {
  packaging: {
    original: 'excels/embalajes.xlsx',
    reduced: 'excels/reduced/embalajes.xlsx',
  },
  entryDispatchGuide: {
    original: 'excels/guias_de_despacho.xlsx',
    reduced: 'excels/reduced/guias_de_despacho.xlsx',
  },
  entryDispatchGuideItem: {
    original: 'excels/items_guia_despacho.xlsx',
    reduced: 'excels/reduced/items_guia_despacho.xlsx',
  },
  internalSku: {
    original: 'excels/sku_interno.xlsx',
    reduced: 'excels/reduced/sku_interno.xlsx',
  },
  donationBox: {
    original: 'excels/cajas_donaciones.xlsx',
    reduced: 'excels/reduced/cajas_donaciones.xlsx',
  },
} as const
