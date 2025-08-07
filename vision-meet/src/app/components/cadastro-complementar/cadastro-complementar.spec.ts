import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroComplementarComponent } from './cadastro-complementar';

describe('CadastroComplementar', () => {
  let component: CadastroComplementarComponent;
  let fixture: ComponentFixture<CadastroComplementarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroComplementarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CadastroComplementarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
