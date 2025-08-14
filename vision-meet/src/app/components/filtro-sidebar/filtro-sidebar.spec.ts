import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltroSidebarComponent } from './filtro-sidebar';

describe('FiltroSidebar', () => {
  let component: FiltroSidebarComponent;
  let fixture: ComponentFixture<FiltroSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltroSidebarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltroSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
