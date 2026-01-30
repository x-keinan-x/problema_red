import React from 'react'

export interface InfoItem {
  label: string
  value: string | number | boolean | null | undefined
}

interface InfoDisplayProps {
  items: InfoItem[]
  className?: string
}

export const InfoDisplay = ({ items, className = '' }: InfoDisplayProps) => {
  const formatValue = (value: string | number | boolean | null | undefined): string => {
    if (value === null || value === undefined) return '-'
    if (typeof value === 'boolean') return value ? 'Sí' : 'No'

    return String(value)
  }

  // Agrupar items en pares para mostrar 2 por línea
  const groupedItems = []
  for (let i = 0; i < items.length; i += 2) {
    const pair = items.slice(i, i + 2)
    // Rellenar con null si es impar para mantener la estructura
    while (pair.length < 2) {
      pair.push({ label: '', value: '' })
    }
    groupedItems.push(pair)
  }

  return (
    <div className={`space-y-0 ${className}`}>
      {groupedItems.map((pair, index) => (
        <div 
          key={index}
          className={`grid grid-cols-4 gap-4 py-3 ${
            index < groupedItems.length - 1 ? 'border-b border-gray-300' : ''
          }`}
        >
          {pair.map((item, itemIndex) => (
            <React.Fragment key={itemIndex}>
              <div className="text-gray-600">
                {item.label && `${item.label}:`}
              </div>
              <div className="font-normal text-gray-900">
                {item.label ? formatValue(item.value) : ''}
              </div>
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  )
}
