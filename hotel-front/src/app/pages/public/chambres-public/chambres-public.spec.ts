import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChambresPublic } from './chambres-public';

describe('ChambresPublic', () => {
  let component: ChambresPublic;
  let fixture: ComponentFixture<ChambresPublic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChambresPublic],
    }).compileComponents();

    fixture = TestBed.createComponent(ChambresPublic);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
