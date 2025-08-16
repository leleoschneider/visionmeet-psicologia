import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaOfertas } from './pagina-ofertas';

describe('PaginaOfertas', () => {
  let component: PaginaOfertas;
  let fixture: ComponentFixture<PaginaOfertas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaOfertas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaOfertas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
