import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ClientsService } from '../../../core/services/clients';

import { GlobalFilterPipe } from '../../../pipes/global-search-pipe';
import { GlobalSortPipe } from '../../../pipes/global-sort-pipe';

declare var bootstrap: any;

@Component({
  selector: 'app-clients',
  imports: [CommonModule, FormsModule, GlobalFilterPipe, GlobalSortPipe],
  templateUrl: './clients.html',
  styleUrl: './clients.scss',
})
export class Clients implements OnInit {
  clients: any[] = [];
  historiqueData: any[] = [];

  form: any = {
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    adresse: '',
    pieceIdentite: '',
  };

  selectedId: number | null = null;

  searchText: string = '';

  page = 1;
  pageSize = 9;

  sortKey: string = 'nom';
  sortOrder: 'asc' | 'desc' = 'asc';


  constructor(
    private readonly clientsService: ClientsService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.load();
  }

  public load() {
    this.clientsService.getAll().subscribe((res: any) => {
      this.clients = res;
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
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      adresse: '',
      pieceIdentite: '',
    };
    const modal = new bootstrap.Modal(document.getElementById('clientModal'));
    modal.show();
  }

  edit(client: any) {
    this.selectedId = client.id;
    this.form = {
      nom: client.nom,
      prenom: client.prenom,
      telephone: client.telephone,
      email: client.email,
      adresse: client.adresse,
      pieceIdentite: client.pieceIdentite,
    };
    const modal = new bootstrap.Modal(document.getElementById('clientModal'));
    modal.show();
  }

  save() {
    if (this.selectedId) {
      this.clientsService.update(this.selectedId, this.form).subscribe(() => {
        this.load();
        bootstrap.Modal.getInstance(document.getElementById('clientModal')).hide();
      });
    } else {
      this.clientsService.create(this.form).subscribe(() => {
        this.load();
        bootstrap.Modal.getInstance(document.getElementById('clientModal')).hide();
      });
    }
  }

  remove(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
      this.clientsService.delete(id).subscribe(() => {
        this.load();
      });
    }
  }

  getNestedValue(obj: any, path: string) {
    return path
      .split('.')
      .reduce((o, key) => o?.[key], obj);
  }

  get filteredClients() {
    return this.clients
      .filter((c: any) =>
        [c.nom, c.prenom, c.email, c.telephone, ...(c.adresse ? [c.adresse] : []), ...(c.pieceIdentite ? [c.pieceIdentite] : [])]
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

  get sortedClients() {
    return new GlobalSortPipe().transform(
      this.filteredClients,
      this.sortKey,
      this.sortOrder,
    );
  }

  get totalPages() {
    return Math.ceil(this.filteredClients.length / this.pageSize);
  }

  get paginatedClients() {
    console.log(this.filteredClients);
    const start = (this.page - 1) * this.pageSize;
    return this.filteredClients.slice(start, start + this.pageSize);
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

  historique(client: any) {
    console.log(client);
    this.historiqueData = client.activites || [];
    const modal = new bootstrap.Modal(document.getElementById('historiqueModal'));
    modal.show();
  }
}
