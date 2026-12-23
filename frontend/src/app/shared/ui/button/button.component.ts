import { Component, ElementRef, inject, input } from '@angular/core';

/** Styles a native button or link, so keyboard and form behaviour stay native. */
@Component({
  selector: 'button[app-button], a[app-button]',
  template: `
    <ng-content />
    @if (pending()) {
      <span class="visually-hidden">, please wait</span>
    }
  `,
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
    // `disabled` would drop keyboard focus, so a pending button stays focusable
    // and swallows clicks here, before any (click) handler or form submit runs.
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.addEventListener(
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
