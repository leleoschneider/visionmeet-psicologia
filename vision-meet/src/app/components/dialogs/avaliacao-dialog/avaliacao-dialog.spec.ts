import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvaliacaoDialog } from './avaliacao-dialog';

describe('AvaliacaoDialog', () => {
  let component: AvaliacaoDialog;
  let fixture: ComponentFixture<AvaliacaoDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvaliacaoDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvaliacaoDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
