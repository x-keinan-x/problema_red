import { LucideIcon } from 'lucide-react'

import { StatItem } from 'ui'

export const mapRequiresSelectionItemStats = ({
  quantity,
  selectedAmount,
  countPositive,
  countNegative,
  icon = undefined,
}: {
  quantity: number
  selectedAmount: number
  countPositive: number
  countNegative: number
  icon?: LucideIcon
}): StatItem[] => {
  return [
    {
      title: 'Cantidad Total',
      value: quantity,
      hasIcon: Boolean(icon),
      icon,
    },
    {
      title: 'Cantidad Seleccionada',
      value: selectedAmount,
      color: 'bg-rda-500',
    },
    {
      title: 'Cantidad por Seleccionar',
      value: quantity - selectedAmount,
      color: 'bg-rda-300',
    },
    {
      title: 'Cantidad por Exceso',
      value: countPositive,
      color: 'bg-rda-100',
    },
    {
      title: 'Cantidad Mermada',
      value: countNegative,
      color: 'bg-rda-800',
    },
  ]
}
