import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockMateriel } from './stock-materiel';

describe('StockMateriel', () => {
  let component: StockMateriel;
  let fixture: ComponentFixture<StockMateriel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockMateriel],
    }).compileComponents();

    fixture = TestBed.createComponent(StockMateriel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
