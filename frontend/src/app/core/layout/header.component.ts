import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header>
      <div class="bar"><a routerLink="/">GymPulse</a></div>
    </header>
  `,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
