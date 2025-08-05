import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipoPerfilComponent } from './tipo-perfil';

describe('TipoPerfilComponent', () => {
  let component: TipoPerfilComponent;
  let fixture: ComponentFixture<TipoPerfilComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TipoPerfilComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TipoPerfilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
