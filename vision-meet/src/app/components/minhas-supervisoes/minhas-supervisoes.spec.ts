import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinhasSupervisoesComponent } from './minhas-supervisoes';

describe('MinhasSupervisoes', () => {
  let component: MinhasSupervisoesComponent;
  let fixture: ComponentFixture<MinhasSupervisoesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinhasSupervisoesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinhasSupervisoesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
