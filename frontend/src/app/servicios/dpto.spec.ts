import { TestBed } from '@angular/core/testing';

import { Dpto } from './dpto';

describe('Dpto', () => {
  let service: Dpto;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Dpto);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
