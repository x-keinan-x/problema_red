'use client'

import { useState, useCallback } from 'react'

export interface AlertState {
  id: string
  type: 'info' | 'success' | 'error'
  title?: string
  description?: string
  showClose?: boolean
  duration?: number
}

export interface UseAlertReturn {
  alerts: AlertState[]
  showAlert: (alert: Omit<AlertState, 'id'>) => void
  showInfo: (title: string, description?: string) => void
  showSuccess: (title: string, description?: string) => void
  showError: (title: string, description?: string) => void
  removeAlert: (id: string) => void
  clearAlerts: () => void
}

export const useAlert = (): UseAlertReturn => {
  const [alerts, setAlerts] = useState<AlertState[]>([])

  const showAlert = useCallback((alert: Omit<AlertState, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newAlert: AlertState = {
      ...alert,
      id,
      showClose: alert.showClose ?? false,
      duration: alert.duration ?? 3000,
    }

    setAlerts((prev) => [...prev, newAlert])

    // Auto-remove after duration
    if (newAlert.duration && newAlert.duration > 0) {
      setTimeout(() => {
        removeAlert(id)
      }, newAlert.duration)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const showInfo = useCallback((title: string, description?: string) => {
    showAlert({ type: 'info', title, description })
  }, [showAlert])

  const showSuccess = useCallback((title: string, description?: string) => {
    showAlert({ type: 'success', title, description })
  }, [showAlert])

  const showError = useCallback((title: string, description?: string) => {
    showAlert({ type: 'error', title, description })
  }, [showAlert])

  const removeAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id))
  }, [])

  const clearAlerts = useCallback(() => {
    setAlerts([])
  }, [])

  return {
    alerts,
    showAlert,
    showInfo,
    showSuccess,
    showError,
    removeAlert,
    clearAlerts,
  }
}
