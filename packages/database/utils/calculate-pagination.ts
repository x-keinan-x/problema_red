export const calculatePagination = ({ page, pageSize }: { page: number; pageSize: number }) => {
  const limit = pageSize
  const offset = (page - 1) * pageSize

  return { limit, offset }
}
