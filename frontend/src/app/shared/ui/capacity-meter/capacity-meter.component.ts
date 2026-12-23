import { Component, computed, input } from '@angular/core';
import { EquipmentStatus } from '../../models/equipment.model';

/** Above this, separate plates are too small to count and one bar is clearer. */
const MAX_PLATES = 10;

/** Draws capacity as plates on a bar: one plate per unit, filled when in use. */
@Component({
  selector: 'app-capacity-meter',
  templateUrl: './capacity-meter.component.html',
  styleUrl: './capacity-meter.component.scss',
  host: { '[attr.data-status]': 'status()' },
})
export class CapacityMeterComponent {
  readonly capacity = input.required<number>();
  readonly occupied = input.required<number>();
  readonly status = input.required<EquipmentStatus>();

  protected readonly label = computed(() => `${this.occupied()} of ${this.capacity()} in use`);
  protected readonly usesPlates = computed(() => this.capacity() <= MAX_PLATES);
  protected readonly plates = computed(() =>
    Array.from({ length: this.capacity() }, (_, index) => index < this.occupied()),
  );
  protected readonly percent = computed(() =>
    Math.min(100, Math.round((this.occupied() / this.capacity()) * 100)),
  );
}
