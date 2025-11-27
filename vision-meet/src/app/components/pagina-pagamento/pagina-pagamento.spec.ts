import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaPagamentoComponent } from './pagina-pagamento';

describe('PaginaPagamento', () => {
  let component: PaginaPagamentoComponent;
  let fixture: ComponentFixture<PaginaPagamentoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaPagamentoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaPagamentoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
