import { PackagingUnitMeasure } from 'domain-clean/enums'

export const packagingUnitMeasureTranslation: Record<PackagingUnitMeasure, string> = {
  [PackagingUnitMeasure.TRAY]: 'Bandeja',
  [PackagingUnitMeasure.BIN]: 'Contenedor',
  [PackagingUnitMeasure.BAG]: 'Bolsa',
  [PackagingUnitMeasure.BOX]: 'Caja',
  [PackagingUnitMeasure.KILOS]: 'Kilos',
  [PackagingUnitMeasure.NET]: 'Malla',
  [PackagingUnitMeasure.PACK]: 'Paquete',
  [PackagingUnitMeasure.UNIT]: 'Unidad',
}
