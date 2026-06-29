import { TestBed } from '@angular/core/testing';

import { Chambres } from './chambres';

describe('Chambres', () => {
  let service: Chambres;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Chambres);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
