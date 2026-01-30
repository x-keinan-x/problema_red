import { AgeSegment } from 'domain-clean/enums'
import { ProductWithRelations } from 'domain-clean/product/product.entity'
import { ageSegmentTranslation, distributionChannelTranslation } from 'translations'

import { InfoItem } from 'ui'

export const mapProductToInfoItems = (product: ProductWithRelations): InfoItem[] => {
  const items: InfoItem[] = []

  // Información básica (no visible en tabla)
  items.push({ label: 'Producto', value: product.name })
  
  // Información de configuración (no visible en tabla)
  if (product.requiresSize !== undefined) {
    items.push({ label: 'Requiere Tamaño', value: product.requiresSize })
  }
  
  if (product.isUnit !== undefined) {
    items.push({ label: 'Es Unidad', value: product.isUnit })
  }

  // Segmentos de edad (no visibles individualmente en tabla)
  Object.values(AgeSegment).forEach(segment => {
    items.push({ 
      label: ageSegmentTranslation[segment], 
      value: product.ageSegments?.includes(segment) 
    })
  })

  // Canales de distribución (no visibles en tabla)
  if (product.channels && product.channels.length > 0) {
    const channelLabels = product.channels.map(channel => distributionChannelTranslation[channel]).join(', ')
    items.push({ label: 'Canales de Distribución', value: channelLabels })
  }

  // Información de configuración específica
  items.push({ label: 'Aplica Canasta', value: product.applyBasket })
  
  // Descripciones del centro
  const hasDescriptions = product.descriptions && product.descriptions.length > 0
  items.push({ label: 'Aplica descripción centro', value: hasDescriptions })
  
  if (hasDescriptions) {
    const descriptionLabels = product.descriptions?.map(d => d.label).join(', ') || ''
    items.push({ label: 'Descripciones', value: descriptionLabels })
  }

  return items
}
