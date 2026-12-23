import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header.component';

@Component({
  selector: 'app-shell',
  imports: [HeaderComponent, RouterOutlet],
  template: `
    <a class="skip" href="#main" (click)="skipTo($event, main)">Skip to content</a>
    <app-header />
    <main #main id="main" tabindex="-1"><router-outlet /></main>
  `,
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  /** With <base href="/">, following "#main" would leave the current page. */
  protected skipTo(event: Event, main: HTMLElement) {
    event.preventDefault();
    main.focus();
  }
}
