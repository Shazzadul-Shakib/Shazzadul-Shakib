'use client';
import { useMemo, useState } from 'react';

interface Options<T> {
  /** Text a search term is matched against. */
  text: (item: T) => string;
  filters?: Record<string, (item: T, value: string) => boolean>;
  sorts?: Record<string, (a: T, b: T) => number>;
  initial?: Record<string, string>;
  pageSize?: number;
}

/** Search, filter, sort and paginate a list. Used by every list on the site. */
export function useListQuery<T>(items: T[], { text, filters = {}, sorts = {}, initial = {}, pageSize }: Options<T>) {
  const [search, setSearch] = useState('');
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [sort, setSort] = useState(Object.keys(sorts)[0] ?? '');
  const [page, setPage] = useState(1);

  const matches = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const result = items.filter(
      (item) =>
        (!needle || text(item).toLowerCase().includes(needle)) &&
        Object.entries(filters).every(([key, test]) => !values[key] || test(item, values[key])),
    );
    return sorts[sort] ? result.sort(sorts[sort]) : result;
    // The option objects are recreated each render; only these inputs change the result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, search, values, sort]);

  const pages = pageSize ? Math.max(1, Math.ceil(matches.length / pageSize)) : 1;
  const current = Math.min(page, pages);

  return {
    results: pageSize ? matches.slice((current - 1) * pageSize, current * pageSize) : matches,
    total: matches.length,
    search,
    setSearch: (v: string) => (setSearch(v), setPage(1)),
    values,
    setValue: (key: string, v: string) => (setValues((p) => ({ ...p, [key]: v })), setPage(1)),
    sort,
    setSort,
    page: current,
    pages,
    setPage,
    reset: () => (setSearch(''), setValues({}), setPage(1)),
  };
}
