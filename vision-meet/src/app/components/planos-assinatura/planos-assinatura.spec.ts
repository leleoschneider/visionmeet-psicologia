import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlanosAssinaturaComponent } from './planos-assinatura';

describe('PlanosAssinatura', () => {
  let component: PlanosAssinaturaComponent;
  let fixture: ComponentFixture<PlanosAssinaturaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanosAssinaturaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlanosAssinaturaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
