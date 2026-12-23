import { Component, signal } from '@angular/core';
import { EquipmentRowComponent } from '../../app/features/equipment/equipment-row/equipment-row.component';
import { Equipment, EquipmentStatus, EquipmentType } from '../../app/shared/models/equipment.model';
import { ButtonComponent } from '../../app/shared/ui/button/button.component';
import { ListSkeletonComponent } from '../../app/shared/ui/state/list-skeleton.component';
import { StateMessageComponent } from '../../app/shared/ui/state/state-message.component';

function sample(
  name: string,
  type: EquipmentType,
  capacity: number,
  occupiedCount: number,
  status: EquipmentStatus,
): Equipment {
  const availableCount = Math.max(0, capacity - occupiedCount);
  return { id: name, gymId: 'n', name, type, capacity, occupiedCount, availableCount, status };
}

/** Every shared component with sample data. Mock configuration only. */
@Component({
  selector: 'app-gallery',
  imports: [ButtonComponent, EquipmentRowComponent, ListSkeletonComponent, StateMessageComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export default class GalleryComponent {
  protected readonly equipment = [
    sample('Bench press', 'STRENGTH', 3, 2, 'LIMITED'),
    sample('Cable crossover', 'STRENGTH', 2, 2, 'FULL'),
    sample('Dumbbell bench', 'FREE_WEIGHTS', 6, 1, 'AVAILABLE'),
    sample('Leg press', 'STRENGTH', 2, 1, 'LIMITED'),
    sample('Rowing machine', 'CARDIO', 4, 1, 'AVAILABLE'),
    sample('Squat rack', 'FREE_WEIGHTS', 3, 3, 'FULL'),
    sample('Treadmill', 'CARDIO', 8, 3, 'AVAILABLE'),
  ];

  protected readonly edgeCases = [
    sample('One unit', 'OTHER', 1, 0, 'AVAILABLE'),
    sample('Ten units', 'CARDIO', 10, 4, 'AVAILABLE'),
    sample('Eleven units', 'CARDIO', 11, 6, 'LIMITED'),
    sample('Fifty units', 'FREE_WEIGHTS', 50, 49, 'LIMITED'),
    sample('More in use than capacity', 'STRENGTH', 2, 3, 'FULL'),
    sample('Broken stair climber', 'CARDIO', 2, 0, 'OUT_OF_SERVICE'),
    sample('Status the app does not know', 'OTHER', 3, 1, 'UNKNOWN'),
    sample(
      'Plate-loaded iso-lateral incline chest press with adjustable seat, second floor',
      'STRENGTH',
      3,
      1,
      'AVAILABLE',
    ),
  ];

  /** Name of the item whose button is pending, to try that state. */
  protected readonly starting = signal<string | undefined>(undefined);

  protected start(name: string) {
    this.starting.set(name);
    setTimeout(() => this.starting.set(undefined), 3000);
  }
}
