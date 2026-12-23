import { Component, computed, input } from '@angular/core';

/** Placeholder rows shown while a list loads. */
@Component({
  selector: 'app-list-skeleton',
  template: `
    <p class="visually-hidden" role="status">Loading</p>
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
  readonly rows = input(5);
  protected readonly rowIndexes = computed(() => Array.from({ length: this.rows() }, (_, i) => i));
}
