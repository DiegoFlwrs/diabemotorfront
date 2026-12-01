export const PAGE_SIZE_OPTIONS = [5, 10, 15, 20, 50] as const;

export type PageSize = (typeof PAGE_SIZE_OPTIONS)[number];

export function resolvePageSize(raw?: string, fallback: PageSize = 5): PageSize {
  const value = Number(raw ?? fallback);
  return PAGE_SIZE_OPTIONS.includes(value as PageSize) ? (value as PageSize) : fallback;
}
