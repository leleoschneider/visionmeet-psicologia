import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriarOfertaDialogComponent } from './criar-oferta-dialog';

describe('CriarOfertaDialog', () => {
  let component: CriarOfertaDialogComponent;
  let fixture: ComponentFixture<CriarOfertaDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriarOfertaDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CriarOfertaDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
