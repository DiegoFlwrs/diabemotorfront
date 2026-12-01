"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  PAGE_SIZE_OPTIONS,
  type PageSize,
} from "@/features/shared/constants/pagination";

type DataPaginationProps = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  basePath: string;
  query?: Record<string, string | undefined>;
};

function buildHref(
  basePath: string,
  query: Record<string, string | undefined> | undefined,
  page: number,
  limit: number,
) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  params.set("limit", String(limit));

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value?.trim()) params.set(key, value.trim());
    }
  }

  return `${basePath}?${params.toString()}`;
}

function getPageNumbers(current: number, totalPages: number): Array<number | "…"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set<number>();
  pages.add(1);
  pages.add(totalPages);
  for (let i = current - 1; i <= current + 1; i += 1) {
    if (i >= 1 && i <= totalPages) pages.add(i);
  }

  const sorted = [...pages].sort((a, b) => a - b);
  const result: Array<number | "…"> = [];

  for (let i = 0; i < sorted.length; i += 1) {
    const page = sorted[i];
    if (i > 0 && page - sorted[i - 1] > 1) {
      result.push("…");
    }
    result.push(page);
  }

  return result;
}

export function DataPagination({
  page,
  limit,
  total,
  totalPages,
  basePath,
  query,
}: DataPaginationProps) {
  const router = useRouter();
  const safeLimit = PAGE_SIZE_OPTIONS.includes(limit as PageSize)
    ? limit
    : 5;
  const pages = getPageNumbers(page, Math.max(1, totalPages));

  return (
    <div className="data-pagination">
      <div className="data-pagination-meta">
        <span>
          {total === 0
            ? "Sin registros"
            : `Mostrando página ${page} de ${Math.max(1, totalPages)} · ${total} registros`}
        </span>

        <label className="page-size">
          Filas
          <select
            name="limit"
            defaultValue={safeLimit}
            onChange={(event) => {
              const nextLimit = event.target.value;
              const params = new URLSearchParams();
              params.set("page", "1");
              params.set("limit", nextLimit);
              if (query) {
                for (const [key, value] of Object.entries(query)) {
                  if (value?.trim()) params.set(key, value.trim());
                }
              }
              router.push(`${basePath}?${params.toString()}`);
            }}
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="data-pagination-nav" aria-label="Paginación">
        {page > 1 ? (
          <Link
            href={buildHref(basePath, query, page - 1, safeLimit)}
            className="page-arrow"
            aria-label="Página anterior"
          >
            ←
          </Link>
        ) : (
          <span className="page-arrow disabled" aria-disabled="true">
            ←
          </span>
        )}

        {pages.map((item, index) =>
          item === "…" ? (
            <span key={`ellipsis-${index}`} className="page-ellipsis">
              …
            </span>
          ) : item === page ? (
            <span key={item} className="page-number active">
              {item}
            </span>
          ) : (
            <Link
              key={item}
              href={buildHref(basePath, query, item, safeLimit)}
              className="page-number"
            >
              {item}
            </Link>
          ),
        )}

        {page < totalPages ? (
          <Link
            href={buildHref(basePath, query, page + 1, safeLimit)}
            className="page-arrow"
            aria-label="Página siguiente"
          >
            →
          </Link>
        ) : (
          <span className="page-arrow disabled" aria-disabled="true">
            →
          </span>
        )}
      </div>
    </div>
  );
}
