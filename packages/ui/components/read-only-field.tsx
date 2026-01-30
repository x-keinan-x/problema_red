interface ReadOnlyFieldProps {
  label: string
  value?: React.ReactNode
}

export function ReadOnlyField({ label, value }: ReadOnlyFieldProps) {
  return (
    <div className="space-y-1">
      <div className="text-sm font-medium text-secondary-foreground">{label}</div>

      <div className="flex h-10 items-center px-3 text-sm text-foreground">{value ?? '-'}</div>
    </div>
  )
}
