export function base64ToFile(base64: string, filename: string, filetype: string): File {
  const byteString = atob(base64)
  const byteNumbers = new Array(byteString.length)

  for (let i = 0; i < byteString.length; i++) {
    byteNumbers[i] = byteString.charCodeAt(i)
  }

  const byteArray = new Uint8Array(byteNumbers)

  return new File([byteArray], filename, { type: filetype })
}
