import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GlobalFilterPipe } from '../../../pipes/global-search-pipe';
import { GlobalSortPipe } from '../../../pipes/global-sort-pipe';

import { PersonnelsService } from '../../../core/services/personnels';
declare var bootstrap: any;

@Component({
  selector: 'app-personnel',
  imports: [CommonModule, FormsModule, GlobalFilterPipe, GlobalSortPipe],
  templateUrl: './personnel.html',
  styleUrl: './personnel.scss',
})
export class Personnel implements OnInit {
  personnels: any[] = [];

  form: any = {
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    poste: '',
    salaire: 0,
    actif: true,
  };

  selectedId: number | null = null;

  searchText: string = '';

  page = 1;
  pageSize = 9;

  sortKey: string = 'nom';
  sortOrder: 'asc' | 'desc' = 'asc';


  constructor(
    private readonly personnelService: PersonnelsService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.load();
  }

  public load() {
    this.personnelService.getAll().subscribe((res: any) => {
      console.log(res);
      this.personnels = res;
      this.cdr.detectChanges();
    });
  }

  toggleSort(key: string) {
    if (this.sortKey === key) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
    }
  }

  openCreate() {
    this.selectedId = null;
    this.form = {
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      poste: '',
      salaire: 0,
      actif: true,
    };
    const modal = new bootstrap.Modal(document.getElementById('personnelModal'));
    modal.show();
  }

  save() {
    if (this.selectedId) {
      this.personnelService.update(this.selectedId, this.form).subscribe(() => {
        this.load();
        bootstrap.Modal.getInstance(document.getElementById('personnelModal')).hide();
      });
    } else {
      this.personnelService.create(this.form).subscribe(() => {
        this.load();
        bootstrap.Modal.getInstance(document.getElementById('personnelModal')).hide();
      });
    }
  }

  remove(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce personnel ?')) {
      this.personnelService.delete(id).subscribe(() => {
        this.load();
      });
    }
  }

  edit(personnel: any) {
    this.selectedId = personnel.id;
    this.form = {
      nom: personnel.nom,
      prenom: personnel.prenom,
      telephone: personnel.telephone,
      email: personnel.email,
      poste: personnel.poste,
      salaire: personnel.salaire,
      actif: personnel.actif,
    };
    const modal = new bootstrap.Modal(document.getElementById('personnelModal'));
    modal.show();
  }

  getNestedValue(obj: any, path: string) {
    return path
      .split('.')
      .reduce((o, key) => o?.[key], obj);
  }

  get filteredPersonnels() {
    return this.personnels
      .filter((c: any) =>
        [c.nom, c.prenom, c.email, c.telephone, ...(c.poste ? [c.poste] : []), ...(c.salaire ? [c.salaire] : [])]
          .join(' ')
          .toLowerCase()
          .includes(this.searchText.toLowerCase())
      )
      .sort((a: any, b: any) => {
        const valueA = this.getNestedValue(a, this.sortKey);
        const valueB = this.getNestedValue(b, this.sortKey);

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

  get sortedPersonnels() {
    return new GlobalSortPipe().transform(
      this.filteredPersonnels,
      this.sortKey,
      this.sortOrder,
    );
  }

  get totalPages() {
    return Math.ceil(this.sortedPersonnels.length / this.pageSize);
  }

  get paginatedPersonnels() {
    const start = (this.page - 1) * this.pageSize;
    return this.sortedPersonnels.slice(start, start + this.pageSize);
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
