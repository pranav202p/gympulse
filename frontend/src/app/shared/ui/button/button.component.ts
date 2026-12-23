import { Component, ElementRef, effect, inject, input } from '@angular/core';
import { AnnouncerService } from '../../a11y/announcer.service';

/** Styles a native button or link, so keyboard and form behaviour stay native. */
@Component({
  selector: 'button[app-button], a[app-button]',
  template: '<ng-content />',
  styleUrl: './button.component.scss',
  host: {
    '[class.secondary]': "variant() === 'secondary'",
    '[class.pending]': 'pending()',
    '[attr.aria-busy]': 'pending() || null',
    '[attr.aria-disabled]': 'pending() || null',
  },
})
export class ButtonComponent {
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly pending = input(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const announcer = inject(AnnouncerService);

    effect(() => {
      if (!this.pending()) return;
      const label = element.textContent?.replace(/\s+/g, ' ').trim() ?? '';
      announcer.announce(`${label}, please wait`);
    });

    // `disabled` would drop keyboard focus, so a pending button stays focusable
    // and swallows clicks here, before any (click) handler or form submit runs.
    element.addEventListener(
      'click',
      (event) => {
        if (!this.pending()) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      },
      { capture: true },
    );
  }
}
