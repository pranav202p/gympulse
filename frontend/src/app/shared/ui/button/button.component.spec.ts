import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AnnouncerService } from '../../a11y/announcer.service';
import { ButtonComponent } from './button.component';

@Component({
  imports: [ButtonComponent],
  template: `
    <form (submit)="submitted($event)">
      <button app-button variant="secondary" [pending]="pending()" (click)="clicks = clicks + 1">
        Start using
      </button>
    </form>
  `,
})
class HostComponent {
  readonly pending = signal(false);
  clicks = 0;
  submits = 0;

  submitted(event: Event) {
    event.preventDefault();
    this.submits++;
  }
}

describe('ButtonComponent', () => {
  async function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    document.body.append(fixture.nativeElement as HTMLElement);
    await fixture.whenStable();
    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    if (!button) throw new Error('button not rendered');
    return { fixture, host: fixture.componentInstance, button };
  }

  it('passes clicks and submits through when idle', async () => {
    const { host, button } = await setup();
    button.click();

    expect(host.clicks).toBe(1);
    expect(host.submits).toBe(1);
    expect(button.hasAttribute('aria-busy')).toBe(false);
    expect(button.classList).toContain('secondary');
  });

  it('ignores clicks and submits while pending, and keeps focus and label', async () => {
    const { fixture, host, button } = await setup();
    const announce = vi.spyOn(TestBed.inject(AnnouncerService), 'announce');
    button.focus();
    host.pending.set(true);
    await fixture.whenStable();
    button.click();

    expect(host.clicks).toBe(0);
    expect(host.submits).toBe(0);
    expect(document.activeElement).toBe(button);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.textContent?.trim()).toBe('Start using');
    expect(announce).toHaveBeenCalledExactlyOnceWith('Start using, please wait');
  });
});
