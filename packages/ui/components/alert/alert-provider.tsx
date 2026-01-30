'use client'

import React, { createContext, useContext } from 'react'

import { Alert, InfoAlert, SuccessAlert, ErrorAlert } from './alert'
import { useAlert, type AlertState } from './use-alert'

interface AlertContextType {
  showInfo: (title: string, description?: string) => void
  showSuccess: (title: string, description?: string) => void
  showError: (title: string, description?: string) => void
  clearAlerts: () => void
}

const AlertContext = createContext<AlertContextType | undefined>(undefined)

export const useAlertContext = () => {
  const context = useContext(AlertContext)
  if (!context) {
    throw new Error('useAlertContext must be used within an AlertProvider')
  }

  return context
}

interface AlertProviderProps {
  children: React.ReactNode
  maxAlerts?: number
}

export const AlertProvider: React.FC<AlertProviderProps> = ({ children, maxAlerts = 5 }) => {
  const { alerts, showInfo, showSuccess, showError, removeAlert, clearAlerts } = useAlert()

  const limitedAlerts = alerts.slice(-maxAlerts)

  const renderAlert = (alert: AlertState) => {
    const commonProps = {
      key: alert.id,
      title: alert.title,
      description: alert.description,
      showClose: alert.showClose ?? false,
      onClose: () => removeAlert(alert.id),
    }

    switch (alert.type) {
      case 'info':
        return <InfoAlert {...commonProps} />
      case 'success':
        return <SuccessAlert {...commonProps} />
      case 'error':
        return <ErrorAlert {...commonProps} />
      default:
        return <Alert {...commonProps} />
    }
  }

  const contextValue: AlertContextType = {
    showInfo,
    showSuccess,
    showError,
    clearAlerts,
  }

  return (
    <AlertContext.Provider value={contextValue}>
      {children}
      <div className="fixed bottom-4 right-4 z-[9999] flex w-96 flex-col gap-3">
        {limitedAlerts.map(renderAlert)}
      </div>
    </AlertContext.Provider>
  )
}
