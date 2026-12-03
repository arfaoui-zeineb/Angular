import { TestBed } from '@angular/core/testing';

import { ConferenceServiceTs } from './conference--service.ts';

describe('ConferenceServiceTs', () => {
  let service: ConferenceServiceTs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConferenceServiceTs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
