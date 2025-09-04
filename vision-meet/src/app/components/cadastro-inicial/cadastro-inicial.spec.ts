import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroInicialComponent } from './cadastro-inicial';

describe('CadastroInicialComponent', () => {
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

  it('form should be invalid when empty', () => {
    expect(component.cadastroForm.valid).toBeFalse();
  });

  it('should validate email correctly', () => {
    const email = component.cadastroForm.controls['email'];
    email.setValue('teste_invalido');
    expect(email.valid).toBeFalse();
    email.setValue('teste@teste.com');
    expect(email.valid).toBeTrue();
  });
});
