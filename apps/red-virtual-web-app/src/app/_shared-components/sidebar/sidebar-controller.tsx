'use client'

import { useEffect, useState } from 'react'

import { SidebarProvider } from 'ui'

const STORAGE_KEY = 'sidebar_state'
const DEFAULT_STATE = true

interface SidebarControllerProps {
  children: React.ReactNode
}

export function SidebarController({ children }: SidebarControllerProps) {
  const [sidebarOpen, setSidebarOpen] = useState<boolean | null>(null)

  // Load initial state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY)

    if (savedState) {
      setSidebarOpen(savedState === 'expanded')
    } else {
      setSidebarOpen(DEFAULT_STATE)
    }
  }, [])

  // Handle sidebar state changes
  const handleSidebarChange = (isOpen: boolean) => {
    setSidebarOpen(isOpen)
    localStorage.setItem(STORAGE_KEY, isOpen ? 'expanded' : 'collapsed')
  }

  // Don't render until we have the initial state
  if (sidebarOpen === null) {
    return null
  }

  return (
    <SidebarProvider open={sidebarOpen} onOpenChange={handleSidebarChange}>
      {children}
    </SidebarProvider>
  )
}
