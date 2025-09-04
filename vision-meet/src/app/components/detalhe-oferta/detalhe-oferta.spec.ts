import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalheOfertaComponent } from './detalhe-oferta';

describe('DetalheOferta', () => {
  let component: DetalheOfertaComponent;
  let fixture: ComponentFixture<DetalheOfertaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalheOfertaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalheOfertaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
