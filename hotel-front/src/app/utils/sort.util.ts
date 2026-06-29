export type SortOrder = 'asc' | 'desc';

export function sortArray<T>(
  array: T[],
  key: keyof T,
  order: SortOrder = 'asc',
): T[] {
  return [...array].sort((a, b) => {
    const valueA = a[key];
    const valueB = b[key];

    if (valueA == null) return 1;
    if (valueB == null) return -1;

    if (typeof valueA === 'number' && typeof valueB === 'number') {
      return order === 'asc' ? valueA - valueB : valueB - valueA;
    }

    if (typeof valueA === 'string' && typeof valueB === 'string') {
      return order === 'asc'
        ? valueA.localeCompare(valueB)
        : valueB.localeCompare(valueA);
    }

    // fallback
    return 0;
  });
}

export function sortArrayAdvanced<T>(
  array: T[],
  key: keyof T,
  order: 'asc' | 'desc' = 'asc',
): T[] {
  return [...array].sort((a, b) => {
    const va = a[key];
    const vb = b[key];

    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;

    let result = 0;

    if (typeof va === 'number' && typeof vb === 'number') {
      result = va - vb;
    } else {
      result = String(va).localeCompare(String(vb));
    }

    return order === 'asc' ? result : -result;
  });
}

export function globalFilter<T>(
  data: T[],
  search: string,
  keys: (keyof T)[],
): T[] {
  if (!search || search.trim() === '') {
    return data;
  }

  const lowerSearch = search.toLowerCase().trim();

  return data.filter((item) => {
    return keys.some((key) => {
      const value = item[key];

      if (value === null || value === undefined) return false;

      return String(value).toLowerCase().includes(lowerSearch);
    });
  });
}

export function globalFilterAdvanced<T>(
  data: T[],
  search: string,
  keys: (keyof T)[],
): T[] {
  if (!search?.trim()) return data;

  const s = search.toLowerCase().trim();

  return data.filter((item) =>
    keys.some((key) => {
      const value = item[key];

      if (value === null || value === undefined) return false;

      if (value instanceof Date) {
        return value.toISOString().toLowerCase().includes(s);
      }

      return value.toString().toLowerCase().includes(s);
    }),
  );
}