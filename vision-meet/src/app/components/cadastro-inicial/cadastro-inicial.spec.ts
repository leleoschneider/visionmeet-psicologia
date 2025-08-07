import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroInicialComponent } from './cadastro-inicial';

describe('CadastroInicial', () => {
  let component: CadastroInicialComponent;
  let fixture: ComponentFixture<CadastroInicialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroInicialComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroInicialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
