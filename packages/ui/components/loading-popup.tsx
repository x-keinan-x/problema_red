'use client'

import { Loader2 } from 'lucide-react'
import { ReactNode } from 'react'

import { Dialog, DialogContent, DialogPortal } from './dialog'

interface LoadingPopupProps {
  open: boolean
  onOpenChange?: (open: boolean) => void
  /** Main message to display under the spinner */
  text: ReactNode
}

export function LoadingPopup({ open, onOpenChange, text }: LoadingPopupProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogContent
          onCloseAutoFocus={(e) => e.preventDefault()}
          className="fixed left-1/2 top-1/2 z-[101] w-[30vw] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-border bg-background p-6 shadow-xl focus:outline-none"
        >
          <div className="flex items-center gap-3">
            <Loader2 aria-hidden className="size-6 animate-spin" />
            <div className="min-w-0 text-sm">{text}</div>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}
