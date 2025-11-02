import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeDeatils } from './employee-deatils';

describe('EmployeeDeatils', () => {
  let component: EmployeeDeatils;
  let fixture: ComponentFixture<EmployeeDeatils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeDeatils]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeDeatils);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
