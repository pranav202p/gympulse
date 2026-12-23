import { TestBed } from '@angular/core/testing';
import { AnnouncerService } from './announcer.service';

describe('AnnouncerService', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('clears before repeating a message, and keeps only the latest', () => {
    const announcer = TestBed.inject(AnnouncerService);
    announcer.announce('Loading');
    vi.runAllTimers();
    expect(announcer.message()).toBe('Loading');

    announcer.announce('Loading');
    expect(announcer.message()).toBe('');

    announcer.announce('Saved');
    vi.runAllTimers();
    expect(announcer.message()).toBe('Saved');
  });
});
