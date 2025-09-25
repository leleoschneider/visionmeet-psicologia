import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DenunciaDialog } from './denuncia-dialog';

describe('DenunciaDialog', () => {
  let component: DenunciaDialog;
  let fixture: ComponentFixture<DenunciaDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DenunciaDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DenunciaDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
