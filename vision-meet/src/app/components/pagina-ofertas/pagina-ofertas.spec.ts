import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaOfertasComponent } from './pagina-ofertas';

describe('PaginaOfertas', () => {
  let component: PaginaOfertasComponent;
  let fixture: ComponentFixture<PaginaOfertasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaOfertasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaOfertasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
