'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { X, AlertTriangle, InfoIcon, CheckCircle2 } from 'lucide-react'
import * as React from 'react'

import { cn } from '../../lib/utils'
import { Button } from '../button'

const alertVariants = cva('relative flex w-full items-start gap-3 rounded-lg border p-4', {
  variants: {
    variant: {
      default: 'bg-background text-foreground',
      info: 'border-blue-600 bg-blue-50 text-black',
      success: 'border-green-600 bg-green-50 text-black',
      error: 'border-red-600 bg-red-50 text-black',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} className={cn(alertVariants({ variant }), className)} {...props} />
))
Alert.displayName = 'Alert'

const AlertTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h5
      ref={ref}
      className={cn('font-medium leading-none tracking-tight text-black', className)}
      {...props}
    />
  ),
)
AlertTitle.displayName = 'AlertTitle'

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('text-sm [&_p]:leading-relaxed mt-1 text-gray-600', className)}
    {...props}
  />
))
AlertDescription.displayName = 'AlertDescription'

const AlertIcon = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex h-5 w-5 items-center justify-center flex-shrink-0 mt-0.5', className)}
      {...props}
    />
  ),
)
AlertIcon.displayName = 'AlertIcon'

const AlertClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      'absolute right-2 top-2 rounded-full p-1 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      className,
    )}
    {...props}
  >
    <X className="size-4" />
    <span className="sr-only">Cerrar</span>
  </button>
))
AlertClose.displayName = 'AlertClose'

interface InfoAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  showClose?: boolean
  onClose?: () => void
}

export const InfoAlert = React.forwardRef<HTMLDivElement, InfoAlertProps>(
  ({ title, description, showClose = false, onClose, className, ...props }, ref) => (
    <Alert ref={ref} variant="info" className={cn('relative', className)} {...props}>
      <AlertIcon>
        <InfoIcon className="size-5 text-blue-600" />
      </AlertIcon>
      <div className="min-w-0 flex-1">
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </div>
      {showClose && <AlertClose onClick={onClose} />}
    </Alert>
  ),
)
InfoAlert.displayName = 'InfoAlert'

interface SuccessAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  showClose?: boolean
  onClose?: () => void
}

export const SuccessAlert = React.forwardRef<HTMLDivElement, SuccessAlertProps>(
  ({ title, description, showClose = false, onClose, className, ...props }, ref) => (
    <Alert ref={ref} variant="success" className={cn('relative', className)} {...props}>
      <AlertIcon>
        <CheckCircle2 className="size-5 text-green-600" />
      </AlertIcon>
      <div className="min-w-0 flex-1">
        {title && <AlertTitle>{title}</AlertTitle>}
        {description && <AlertDescription>{description}</AlertDescription>}
      </div>
      {showClose && <AlertClose onClick={onClose} />}
    </Alert>
  ),
)
SuccessAlert.displayName = 'SuccessAlert'

interface ErrorAlertProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  showClose?: boolean
  onClose?: () => void
  deleteOnClick?: () => void
  cancelOnClick?: () => void
  isDeleteLoading?: boolean
}

export const ErrorAlert = React.forwardRef<HTMLDivElement, ErrorAlertProps>(
  (
    {
      title,
      description,
      showClose = false,
      onClose,
      className,
      deleteOnClick,
      cancelOnClick,
      isDeleteLoading,
      ...props
    },
    ref,
  ) => (
    <Alert ref={ref} variant="error" className={cn('relative', className)} {...props}>
      <AlertIcon>
        <AlertTriangle className="size-5 text-red-600" />
      </AlertIcon>
      <div className="min-w-0 flex-1">
        <div className="flex flex-row justify-between">
          <div>
            {title && <AlertTitle>{title}</AlertTitle>}
            {description && <AlertDescription>{description}</AlertDescription>}
          </div>
          <div className="flex flex-row gap-2">
            {deleteOnClick && (
              <Button
                variant="primary"
                className="bg-red-600 text-xs hover:bg-red-700"
                onClick={deleteOnClick}
                loading={isDeleteLoading}
              >
                Eliminar
              </Button>
            )}
            {cancelOnClick && (
              <Button
                variant="secondary"
                className="border-red-600 bg-transparent text-xs text-red-600 hover:border-red-700 hover:bg-transparent hover:text-red-700"
                onClick={cancelOnClick}
              >
                Cancelar
              </Button>
            )}
          </div>
        </div>
      </div>
      {showClose && <AlertClose onClick={onClose} />}
    </Alert>
  ),
)
ErrorAlert.displayName = 'ErrorAlert'

export { Alert, AlertTitle, AlertDescription, AlertIcon, AlertClose }

export type { VariantProps } from 'class-variance-authority'
