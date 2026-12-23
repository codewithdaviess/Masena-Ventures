export const EXPERIENCE_PAGE_SIZE = 9;

export function paginateItems<T>(
  items: T[],
  requestedPage: number,
  pageSize = EXPERIENCE_PAGE_SIZE,
) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    currentPage,
    totalPages,
    totalItems: items.length,
  };
}
