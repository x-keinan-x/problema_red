'use client'

import { Priority } from 'domain-clean/enums'
import { useState } from 'react'

import { Button } from 'ui'

import { SupplyRequestDrawer } from './supply-request-drawer'

interface SupplyRequestButtonProps {
  centers: { id: string; name: string; priority: Priority }[]
}

export function SupplyRequestButton({ centers }: SupplyRequestButtonProps) {
  const [supplyRequestDrawerOpen, setSupplyRequestDrawerOpen] = useState(false)

  return (
    <>
      <Button
        variant="primary"
        onClick={() => setSupplyRequestDrawerOpen(true)}
      >
        ¿Qué hay para mí?
      </Button>
      <SupplyRequestDrawer
        open={supplyRequestDrawerOpen}
        onOpenChange={setSupplyRequestDrawerOpen}
        centers={centers}
      />
    </>
  )
}
