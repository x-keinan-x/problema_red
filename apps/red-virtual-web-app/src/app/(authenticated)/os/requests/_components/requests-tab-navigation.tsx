'use client'

import { useFilters } from 'ui'

interface RequestsTabNavigationProps {
  defaultValue: string
}

export const RequestsTabNavigation = ({ defaultValue }: RequestsTabNavigationProps) => {
  const { setFilters, getFilter } = useFilters()
  const currentTab = getFilter('tab') ?? defaultValue

  const handleTabChange = (tabValue: string) => {
    setFilters({ tab: tabValue, page: '1' })
  }

  const tabs = [
    {
      value: 'assign',
      label: 'Asignar',
      onClick: () => handleTabChange('assign'),
    },
    {
      value: 'history',
      label: 'Histórico',
      onClick: () => handleTabChange('history'),
    },
  ]

  return (
    <div className="flex space-x-6">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={tab.onClick}
          className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
            currentTab === tab.value
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
