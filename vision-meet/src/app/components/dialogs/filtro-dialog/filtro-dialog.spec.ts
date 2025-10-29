import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroDialogComponent } from './filtro-dialog';

describe('FiltroDialog', () => {
  let component: FiltroDialogComponent;
  let fixture: ComponentFixture<FiltroDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltroDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
