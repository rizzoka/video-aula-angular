import { TestBed } from '@angular/core/testing';

import { EnviarFormulario } from './enviar-formulario';

describe('EnviarFormulario', () => {
  let service: EnviarFormulario;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnviarFormulario);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
