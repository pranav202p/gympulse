import { Component, computed, input } from '@angular/core';
import { EQUIPMENT_STATUS_LABELS, EquipmentStatus } from '../../models/equipment.model';

/** Shows how many units are free, or the status when none can be used. */
@Component({
  selector: 'app-availability',
  template: `
    @if (statusOnly(); as label) {
      {{ label }}
    } @else {
      <span class="number">{{ free() }}</span> of {{ capacity() }} free
    }
  `,
  styleUrl: './availability.component.scss',
  host: { '[attr.data-status]': 'status()' },
})
export class AvailabilityComponent {
  readonly free = input.required<number>();
  readonly capacity = input.required<number>();
  readonly status = input.required<EquipmentStatus>();

  protected readonly statusOnly = computed(() => {
    const status = this.status();
    return status === 'FULL' || status === 'OUT_OF_SERVICE'
      ? EQUIPMENT_STATUS_LABELS[status]
      : undefined;
  });
}
