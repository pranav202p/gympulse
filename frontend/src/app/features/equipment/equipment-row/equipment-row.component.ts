import { Component, computed, input } from '@angular/core';
import {
  EQUIPMENT_STATUS_LABELS,
  EQUIPMENT_TYPE_LABELS,
  Equipment,
} from '../../../shared/models/equipment.model';
import { AvailabilityComponent } from '../../../shared/ui/availability/availability.component';
import { CapacityMeterComponent } from '../../../shared/ui/capacity-meter/capacity-meter.component';

/** One line of the equipment list. Project the action, such as "Start using". */
@Component({
  selector: 'app-equipment-row',
  imports: [AvailabilityComponent, CapacityMeterComponent],
  templateUrl: './equipment-row.component.html',
  styleUrl: './equipment-row.component.scss',
})
export class EquipmentRowComponent {
  readonly equipment = input.required<Equipment>();

  protected readonly summary = computed(() => {
    const { type, status } = this.equipment();
    return `${EQUIPMENT_TYPE_LABELS[type]}, ${EQUIPMENT_STATUS_LABELS[status].toLowerCase()}`;
  });
}
