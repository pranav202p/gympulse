import { TestBed } from '@angular/core/testing';
import { EquipmentStatus } from '../../models/equipment.model';
import { CapacityMeterComponent } from './capacity-meter.component';

async function render(capacity: number, occupied: number, status: EquipmentStatus = 'LIMITED') {
  const fixture = TestBed.createComponent(CapacityMeterComponent);
  fixture.componentRef.setInput('capacity', capacity);
  fixture.componentRef.setInput('occupied', occupied);
  fixture.componentRef.setInput('status', status);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('CapacityMeterComponent', () => {
  it.each([
    { capacity: 1, occupied: 1, filled: 1 },
    { capacity: 3, occupied: 2, filled: 2 },
    { capacity: 10, occupied: 0, filled: 0 },
    { capacity: 3, occupied: 5, filled: 3 },
  ])('draws $filled filled of $capacity plates', async ({ capacity, occupied, filled }) => {
    const element = await render(capacity, occupied);

    expect(element.querySelectorAll('.plate')).toHaveLength(capacity);
    expect(element.querySelectorAll('.plate.filled')).toHaveLength(filled);
    expect(element.querySelector('.track')).toBeNull();
  });

  it.each([
    { capacity: 11, occupied: 0, width: '0%' },
    { capacity: 50, occupied: 25, width: '50%' },
    { capacity: 12, occupied: 20, width: '100%' },
  ])('draws a bar at $width for capacity $capacity', async ({ capacity, occupied, width }) => {
    const element = await render(capacity, occupied);

    expect(element.querySelectorAll('.plate')).toHaveLength(0);
    const fill = element.querySelector<HTMLElement>('.fill');
    expect(fill?.style.getPropertyValue('inline-size')).toBe(width);
  });

  it('tells screen readers how many are in use', async () => {
    const element = await render(3, 2);

    expect(element.querySelector('[role=img]')?.getAttribute('aria-label')).toBe('2 of 3 in use');
  });

  it('draws nothing when out of service', async () => {
    const element = await render(3, 0, 'OUT_OF_SERVICE');

    expect(element.querySelector('.meter')).toBeNull();
  });
});
