export async function sendMailsSafely<T>(
  promises: Promise<T>[],
  contextLabel?: string,
  emails?: string[],
): Promise<PromiseSettledResult<T>[]> {
  const results = await Promise.allSettled(promises)

  results.forEach((result, index) => {
    if (result.status === 'rejected') {
      // eslint-disable-next-line no-console
      console.error(
        `[mailer] ${contextLabel ?? ''} Mail to ${emails?.[index] ?? 'unknown'} failed:`,
        result.reason,
      )
    }
  })

  return results
}
