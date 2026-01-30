import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'
import * as React from 'react'

import { cn } from 'ui/lib/utils'

const badgeVariants = cva(
  'inline-flex h-5 w-fit items-center rounded-md border px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border border-slate-400 bg-slate-50 text-slate-600',
        success: 'border-green-600 bg-green-600 text-white',
        primary: 'border-primary bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'text-foreground',
        muted: 'border-transparent bg-muted text-muted-foreground ring-1 ring-muted-foreground',
        ghost: 'border-border bg-white',
        active: 'border-transparent bg-success font-medium text-success-foreground',
        inactive: 'border-transparent bg-destructive font-medium text-destructive-foreground',
        pending: 'border-transparent bg-warning font-medium text-warning-foreground',
        liquidating: 'border-transparent bg-warning font-medium text-warning-foreground',
      },
      form: {
        pill: 'rounded-full',
        default: 'rounded-md',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  onDelete?: () => void
  form?: 'pill'
}

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant']

function Badge({ className, variant, form, children, onDelete, ...props }: BadgeProps) {
  if (!children) return null

  return (
    <div
      onClick={onDelete}
      className={cn(badgeVariants({ variant, form: form || 'default' }), className)}
      {...props}
    >
      {children}
      {onDelete && <X className="size-4" />}
    </div>
  )
}

export { Badge, badgeVariants }
