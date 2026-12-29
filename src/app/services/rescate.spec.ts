
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { RescateService } from './rescate';

describe('RescateService', () => {
  let service: RescateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()]
    });

    service = TestBed.inject(RescateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
