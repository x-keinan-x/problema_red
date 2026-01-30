import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import * as React from 'react'

import { cn } from '../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md px-4 py-2 text-base ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'border border-input bg-background text-white hover:bg-accent disabled:bg-background/50',
        primary: 'bg-primary text-white hover:bg-primary-hover disabled:bg-secondary',
        secondary:
          'border border-secondary bg-background text-secondary-foreground hover:border-primary hover:bg-rda-100 hover:text-primary',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: '!p-0 underline-offset-4 hover:underline',
        dashed: 'border border-dashed border-input bg-white',
      },
      size: {
        default: 'px-4 py-2',
        sm: 'rounded-md px-3',
        lg: 'rounded-md px-8',
        icon: 'size-9 p-[10px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
  icon?: JSX.Element
  iconPosition?: 'left' | 'right'
  separate?: boolean
  href?: string
}

const ButtonIcon = ({ children, size }: { children: React.ReactNode; size: number }) => {
  if (!React.isValidElement(children)) return null

  return (
    <div className="flex items-center justify-center" style={{ width: size, height: size }}>
      {React.cloneElement(children, { size })}
    </div>
  )
}

const getIconSize = (variant?: ButtonProps['variant']) => {
  if (variant === 'primary' || variant === 'secondary') return 20

  return 16
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      children,
      loading,
      icon,
      iconPosition = 'left',
      separate = false,
      href,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'

    const renderLink = (content: React.ReactNode) => {
      if (href) {
        return (
          <Link href={href} passHref legacyBehavior>
            {content}
          </Link>
        )
      }

      return content
    }

    const renderButton = () => {
      const iconSize = getIconSize(variant)

      if (loading) {
        return (
          <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
            <div className="flex flex-row items-center">
              <ButtonIcon size={iconSize}>
                <Loader2 className="mr-2 animate-spin" />
              </ButtonIcon>
              {children}
            </div>
          </Comp>
        )
      }
      if (separate && icon) {
        return (
          <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
            <div className="flex w-full items-center justify-between">
              <span>{children}</span>
              <ButtonIcon size={iconSize}>{icon}</ButtonIcon>
            </div>
          </Comp>
        )
      }

      return (
        <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
          <div className="flex flex-row items-center gap-2">
            {iconPosition === 'left' && icon && <ButtonIcon size={iconSize}>{icon}</ButtonIcon>}
            {children}
            {iconPosition === 'right' && icon && <ButtonIcon size={iconSize}>{icon}</ButtonIcon>}
          </div>
        </Comp>
      )
    }

    const renderIconButton = () => {
      if (icon) {
        return (
          <Comp
            className={cn(buttonVariants({ variant, size: 'icon', className }))}
            ref={ref}
            {...props}
          >
            {loading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <div className="flex items-center">{icon}</div>
            )}
          </Comp>
        )
      }

      return renderButton()
    }

    return (
      <>
        <div className="sm:hidden">{renderIconButton()}</div>
        <div className="hidden sm:flex">{renderLink(renderButton())}</div>
      </>
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
