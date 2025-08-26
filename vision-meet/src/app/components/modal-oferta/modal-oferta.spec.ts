import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalOferta } from './modal-oferta';

describe('ModalOferta', () => {
  let component: ModalOferta;
  let fixture: ComponentFixture<ModalOferta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalOferta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalOferta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
