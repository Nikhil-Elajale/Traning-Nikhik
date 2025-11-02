import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventCardList } from './event-card-list';

describe('EventCardList', () => {
  let component: EventCardList;
  let fixture: ComponentFixture<EventCardList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCardList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventCardList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
