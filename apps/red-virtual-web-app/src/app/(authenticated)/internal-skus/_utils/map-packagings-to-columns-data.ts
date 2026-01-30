import { Packaging } from 'domain-clean/packaging/packaging.entity'
import { packagingUnitMeasureTranslation } from 'translations'

export function mapPackagingsToColumnsData(packagings: Packaging[]) {
  return packagings.map((packaging) => ({
    id: packaging.id,
    displayId: String(packaging.displayId) ?? '-',
    description: packaging.description ?? '-',
    unitMeasure: packagingUnitMeasureTranslation[packaging.unitMeasure] ?? '-',
    quantity: String(packaging.quantity) ?? '-',
    divisible: String(packaging.divisible) ?? '-',
  }))
}
