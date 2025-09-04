import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MinhasSupervisoes } from './minhas-supervisoes';

describe('MinhasSupervisoes', () => {
  let component: MinhasSupervisoes;
  let fixture: ComponentFixture<MinhasSupervisoes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MinhasSupervisoes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MinhasSupervisoes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
