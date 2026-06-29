import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ChambresService } from '../../../core/services/chambres';

import { GlobalFilterPipe } from '../../../pipes/global-search-pipe';
import { GlobalSortPipe } from '../../../pipes/global-sort-pipe';

declare var bootstrap: any;

@Component({
  selector: 'app-chambres',
  imports: [CommonModule, FormsModule, GlobalFilterPipe, GlobalSortPipe],
  templateUrl: './chambres.html',
  styleUrl: './chambres.scss',
})
export class Chambres implements OnInit {
  chambres: any[] = [];

  form: any = {
    numero: '',
    type: '',
    prix: 0,
    capacite: 1,
    description: '',
    image: '',
  };

  selectedId: number | null = null;

  searchText: string = '';

  page = 1;
  pageSize = 9;

  sortKey: string = 'numero';
  sortOrder: 'asc' | 'desc' = 'asc';

  constructor(
    private readonly chambresService: ChambresService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.chambresService.getAll().subscribe((res: any) => {
      this.chambres = res;
      this.cdr.detectChanges();
    });
  }

  toggleSort(key: string) {
    if (this.sortKey === key) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortOrder = 'asc';
    }
  }

  openCreate() {
    this.selectedId = null;

    this.form = {
      numero: '',
      type: '',
      prix: 0,
      capacite: 1,
      description: '',
      image: '',
    };

    new bootstrap.Modal(
      document.getElementById('chambreModal'),
    ).show();
  }

  edit(chambre: any) {
    this.selectedId = chambre.id;

    this.form = {
      ...chambre,
    };

    new bootstrap.Modal(
      document.getElementById('chambreModal'),
    ).show();
  }

  save() {
    if (this.selectedId) {
      this.chambresService
        .update(this.selectedId, this.form)
        .subscribe(() => {
          this.load();
        });
    } else {
      this.chambresService.create(this.form).subscribe(() => {
        this.load();
      });
    }

    bootstrap.Modal.getInstance(
      document.getElementById('chambreModal'),
    )?.hide();
  }

  remove(id: number) {
    if (!confirm('Supprimer cette chambre ?')) {
      return;
    }

    this.chambresService.delete(id).subscribe(() => {
      this.load();
    });
  }

  upload(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    this.chambresService.uploadImage(file).subscribe((res) => {
      this.form.image = res.image;
    });
  }

  imageUrl(path: string) {
    return `http://localhost:3000${path}`;
  }

  get filteredChambres() {
    return this.chambres
      .filter((c: any) =>
        [c.numero, c.type]
          .join(' ')
          .toLowerCase()
          .includes(this.searchText.toLowerCase())
      )
      .sort((a: any, b: any) => {
        const valueA = a[this.sortKey];
        const valueB = b[this.sortKey];

        if (typeof valueA === 'number') {
          return this.sortOrder === 'asc'
            ? valueA - valueB
            : valueB - valueA;
        }

        return this.sortOrder === 'asc'
          ? String(valueA).localeCompare(String(valueB))
          : String(valueB).localeCompare(String(valueA));
      });
  }

  get paginatedChambres() {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredChambres.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.filteredChambres.length / this.pageSize);
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
    }
  }
}