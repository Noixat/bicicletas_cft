import { TestBed } from '@angular/core/testing';

import { Bicicletas } from './bicicletas';

describe('Bicicletas', () => {
  let service: Bicicletas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bicicletas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
