import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalheOferta } from './detalhe-oferta';

describe('DetalheOferta', () => {
  let component: DetalheOferta;
  let fixture: ComponentFixture<DetalheOferta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalheOferta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalheOferta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
