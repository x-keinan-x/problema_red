'use client'

import { format } from 'date-fns'
import { CalendarIcon, X } from 'lucide-react'
import * as React from 'react'

import { cn } from '../lib/utils'
import { Button } from './button'
import { Calendar } from './calendar'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { P } from './typography'

interface DatePickerOrTextProps {
  value?: Date
  buttonDisabled?: boolean
  calendarDisabled?: boolean | ((date: Date) => boolean)
  isEditable?: boolean
  placeholder?: string
  className?: string
  onChange?: (date: Date | undefined) => void
  dateFormat?: string
  separate?: boolean
  subtitle?: string
  onDelete?: () => void
  fromYear?: number
  toYear?: number
}

export const DatePickerOrText = React.forwardRef<HTMLButtonElement, DatePickerOrTextProps>(
  (
    {
      buttonDisabled,
      calendarDisabled,
      isEditable,
      value,
      placeholder = '',
      className,
      separate = false,
      onChange,
      dateFormat = 'dd-MM-yyyy',
      subtitle,
      onDelete,
      fromYear,
      toYear,
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false)

    if (!isEditable) {
      return (
        <span className={cn('flex w-full px-3 py-2 text-sm font-normal', className)}>
          {value ? format(value, dateFormat) : '-'}
        </span>
      )
    }

    return (
      <div className="relative">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              ref={ref}
              variant="outline"
              disabled={buttonDisabled}
              className={cn(
                'w-full flex items-center justify-between',
                value && onDelete && 'pr-8',
                !value && 'text-muted-foreground',
                className,
              )}
              separate={separate}
              icon={<CalendarIcon className="ml-auto size-5 shrink-0" />}
            >
              <>
                <P className="text-sm font-semibold text-secondary-foreground">{subtitle}</P>

                {value ? (
                  <P className="flex-1 text-left text-sm">{format(value, dateFormat)}</P>
                ) : (
                  <P className="flex-1 text-left text-sm text-primary-foreground">{placeholder}</P>
                )}
              </>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={value}
              onSelect={(date) => {
                onChange?.(date)
                setOpen(false)
              }}
              captionLayout="dropdown"
              initialFocus
              disabled={calendarDisabled}
              {...(fromYear && { fromYear })}
              {...(toYear && { toYear })}
            />
          </PopoverContent>
        </Popover>

        {onDelete && value && (
          <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-closed"
            onClick={onDelete}
          >
            <X className="size-4" />
          </button>
        )}
      </div>
    )
  },
)

DatePickerOrText.displayName = 'DatePickerOrText'
