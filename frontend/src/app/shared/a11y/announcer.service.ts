import { Injectable, signal } from '@angular/core';

/** Clearing first makes a repeated message count as a change and be read again. */
const CLEAR_MS = 100;

/**
 * Speaks short messages to screen readers. The shell shows `message` in a live
 * region that is always in the page, because regions added together with their
 * text are often not read.
 */
@Injectable({ providedIn: 'root' })
export class AnnouncerService {
  private readonly text = signal('');
  readonly message = this.text.asReadonly();
  private timer: ReturnType<typeof setTimeout> | undefined;

  announce(message: string) {
    clearTimeout(this.timer);
    this.text.set('');
    this.timer = setTimeout(() => this.text.set(message), CLEAR_MS);
  }
}
