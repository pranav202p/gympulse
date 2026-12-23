import { Component, computed, inject, input } from '@angular/core';
import { AnnouncerService } from '../../a11y/announcer.service';

/** Placeholder rows shown while a list loads. */
@Component({
  selector: 'app-list-skeleton',
  template: `
    <div class="row-list" aria-hidden="true">
      @for (row of rowIndexes(); track row) {
        <div class="row">
          <span class="block name"></span>
          <span class="block count"></span>
          <span class="block meter"></span>
        </div>
      }
    </div>
  `,
  styleUrl: './list-skeleton.component.scss',
})
export class ListSkeletonComponent {
  constructor() {
    inject(AnnouncerService).announce('Loading');
  }

  readonly rows = input(5);
  protected readonly rowIndexes = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
}
