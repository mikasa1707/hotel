import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationPublic } from './reservation-public';

describe('ReservationPublic', () => {
  let component: ReservationPublic;
  let fixture: ComponentFixture<ReservationPublic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationPublic],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationPublic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
