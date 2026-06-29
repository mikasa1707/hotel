import { TestBed } from '@angular/core/testing';

import { Personnels } from './personnels';

describe('Personnels', () => {
  let service: Personnels;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Personnels);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
