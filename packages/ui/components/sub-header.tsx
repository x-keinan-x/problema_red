'use client'

import { Permission } from 'domain-clean/enums'
import { CircleArrowLeft } from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import { useRouter } from 'next/navigation'
import * as React from 'react'

import { Button, H1, P } from 'ui'
import { cn } from 'ui/lib/utils'

import { RequirePermission } from '../hooks/use-permissions'

type ButtonVariant = React.ComponentProps<typeof Button>['variant']

export type SubHeaderAction = {
  id: string
  label?: string
  onClick?: () => void
  variant?: ButtonVariant
  icon?: React.ComponentType<LucideProps>
  iconPosition?: 'left' | 'right'
  disabled?: boolean
  className?: string
  requiredPermission?: Permission[] | Permission
  href?: string
}

export interface SubHeaderProps {
  title: string
  onBack?: string
  backIcon?: React.ComponentType<LucideProps>
  actions?: SubHeaderAction[]
  className?: string
  innerClassName?: string
}

export function SubHeader({
  title,
  onBack,
  backIcon: BackIcon = CircleArrowLeft,
  actions = [],
  className,
  innerClassName,
}: SubHeaderProps) {
  const router = useRouter()

  const handleBack = React.useCallback(() => {
    if (onBack) return router.push(onBack)
  }, [onBack, router])

  return (
    <div className={cn('', className)}>
      <div className={cn('flex flex-row items-center justify-between', innerClassName)}>
        <div className="flex items-center gap-3">
          {onBack && (
            <Button variant="link" onClick={handleBack} aria-label="Volver">
              <BackIcon />
            </Button>
          )}
          <H1>{title}</H1>
        </div>

        {actions?.length ? (
          <div className="flex items-center gap-2">
            {actions.map((a) => {
              const Icon = a.icon
              const isRight = a.iconPosition === 'right'

              return (
                <RequirePermission required={a.requiredPermission} key={a.id}>
                  <Button
                    key={a.id}
                    variant={a.variant ?? 'primary'}
                    onClick={a.onClick}
                    disabled={a.disabled}
                    className={a.className}
                    href={a.href}
                  >
                    {!isRight && Icon && <Icon size={18} />}
                    {a.label && (
                      <P className={cn(a.variant === 'primary' && 'text-white')}>{a.label}</P>
                    )}
                    {isRight && Icon && <Icon size={18} />}
                  </Button>
                </RequirePermission>
              )
            })}
          </div>
        ) : null}
      </div>
    </div>
  )
}
