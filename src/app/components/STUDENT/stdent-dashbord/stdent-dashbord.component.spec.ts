import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StdentDashbordComponent } from './stdent-dashbord.component';

describe('StdentDashbordComponent', () => {
  let component: StdentDashbordComponent;
  let fixture: ComponentFixture<StdentDashbordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StdentDashbordComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StdentDashbordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
