import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardSupervisaoComponent } from './card-supervisao';

describe('CardSupervisao', () => {
  let component: CardSupervisaoComponent;
  let fixture: ComponentFixture<CardSupervisaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardSupervisaoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardSupervisaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
