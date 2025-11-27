import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermosDialogComponent } from './termos-dialog';

describe('TermosDialog', () => {
  let component: TermosDialogComponent;
  let fixture: ComponentFixture<TermosDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TermosDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TermosDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
