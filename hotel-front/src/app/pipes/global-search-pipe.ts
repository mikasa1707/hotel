import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'globalFilter',
  standalone: true,
})
export class GlobalFilterPipe implements PipeTransform {

  transform(items: any[], search: string, keys: string[]): any[] {
    if (!items) return [];
    if (!search || search.trim() === '') return items;

    const lower = search.toLowerCase().trim();

    return items.filter(item =>
      keys.some(key => {
        const value = item[key];
        if (value === null || value === undefined) return false;

        return String(value).toLowerCase().includes(lower);
      })
    );
  }
}