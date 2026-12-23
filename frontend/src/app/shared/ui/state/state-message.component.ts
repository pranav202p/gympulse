import { Component, input } from '@angular/core';

/** Shown in place of content that is empty or failed to load. Project an
    explanation and, where there is a next step, a button. */
@Component({
  selector: 'app-state-message',
  template: `
    <div class="message" [attr.role]="kind() === 'error' ? 'alert' : null">
      <h2>{{ heading() }}</h2>
      <ng-content />
    </div>
  `,
  styleUrl: './state-message.component.scss',
})
export class StateMessageComponent {
  readonly heading = input.required<string>();
  readonly kind = input<'empty' | 'error'>('empty');
}
