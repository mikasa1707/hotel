import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'globalSort',
  standalone: true,
})
export class GlobalSortPipe implements PipeTransform {

  transform(
    items: any[],
    key: string,
    order: 'asc' | 'desc' = 'asc'
  ): any[] {

    if (!items) return [];

    return [...items].sort((a, b) => {
      const valueA = a[key];
      const valueB = b[key];

      if (valueA == null) return 1;
      if (valueB == null) return -1;

      // number
      if (typeof valueA === 'number' && typeof valueB === 'number') {
        return order === 'asc'
          ? valueA - valueB
          : valueB - valueA;
      }

      // string
      return order === 'asc'
        ? String(valueA).localeCompare(String(valueB))
        : String(valueB).localeCompare(String(valueA));
    });
  }
}