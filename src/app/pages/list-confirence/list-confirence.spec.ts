import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListConfirence } from './list-confirence';

describe('ListConfirence', () => {
  let component: ListConfirence;
  let fixture: ComponentFixture<ListConfirence>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListConfirence],
    }).compileComponents();

    fixture = TestBed.createComponent(ListConfirence);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
