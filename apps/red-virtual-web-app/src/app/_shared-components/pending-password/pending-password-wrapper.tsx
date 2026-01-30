'use client'

import { UserStatus } from 'domain-clean/enums'
import { useState, useEffect } from 'react'

import { CurrentUserData } from '../../_fetchers/get-current-user.fetcher'
import { PendingPasswordModal } from './pending-password-modal'

interface PendingPasswordWrapperProps {
  currentUser: CurrentUserData
  children: React.ReactNode
}

export function PendingPasswordWrapper({ currentUser, children }: PendingPasswordWrapperProps) {
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (currentUser?.status === UserStatus.PENDING_PASSWORD) {
      setShowModal(true)
    }
  }, [currentUser?.status])

  const handleCloseModal = () => {
    setShowModal(false)
  }

  return (
    <>
      {children}
      <PendingPasswordModal 
        isOpen={showModal} 
        onClose={handleCloseModal}
      />
    </>
  )
}
