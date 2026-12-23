import { TestBed } from '@angular/core/testing';
import { EquipmentRowComponent } from './equipment-row.component';

describe('EquipmentRowComponent', () => {
  it('shows name, type, status in words and the free count', async () => {
    const fixture = TestBed.createComponent(EquipmentRowComponent);
    fixture.componentRef.setInput('equipment', {
      id: '1',
      gymId: '1',
      name: 'Squat rack',
      type: 'FREE_WEIGHTS',
      capacity: 3,
      occupiedCount: 2,
      availableCount: 1,
      status: 'LIMITED',
    });
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h2')?.textContent).toBe('Squat rack');
    expect(element.querySelector('.summary')?.textContent).toBe('Free weights, limited');
    expect(element.querySelector('app-availability')?.textContent?.trim()).toBe('1 of 3 free');
    expect(element.querySelectorAll('.plate.filled')).toHaveLength(2);
  });
});
