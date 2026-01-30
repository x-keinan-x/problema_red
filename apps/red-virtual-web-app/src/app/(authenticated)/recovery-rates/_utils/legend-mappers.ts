export const getExceptionBooleanToClassName: Record<string, string> = {
  true: 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-secondary',
}

export const getExceptionValueMapper: Record<string, string> = {
  true: 'Excepción',
}

export const getClassNameByText = (text: string): string => {
  switch (text) {
    case 'Excepción':
      return 'relative before:content-[""] before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-secondary'
    default:
      return ''
  }
}
