import { ContainerMaterial } from 'domain-clean/enums'

export const containerMaterialTranslation: Record<ContainerMaterial, string> = {
  [ContainerMaterial.TRAY]: 'Bandeja',
  [ContainerMaterial.BIN]: 'Bin',
  [ContainerMaterial.MAXISACA]: 'Maxisaca',
  [ContainerMaterial.PALLET]: 'Pallet',
  [ContainerMaterial.BOX]: 'Caja',
}
