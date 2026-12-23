import { TestBed } from '@angular/core/testing';
import { EquipmentStatus } from '../../models/equipment.model';
import { AvailabilityComponent } from './availability.component';

describe('AvailabilityComponent', () => {
  it.each<{ free: number; status: EquipmentStatus; text: string }>([
    { free: 1, status: 'LIMITED', text: '1 of 3 free' },
    { free: 3, status: 'AVAILABLE', text: '3 of 3 free' },
    { free: 2, status: 'UNKNOWN', text: '2 of 3 free' },
    { free: 0, status: 'FULL', text: 'Full' },
    { free: 3, status: 'OUT_OF_SERVICE', text: 'Out of service' },
    // The server decides: a count of zero alone does not make it full.
    { free: 0, status: 'LIMITED', text: '0 of 3 free' },
  ])('shows "$text" for $status', async ({ free, status, text }) => {
    const fixture = TestBed.createComponent(AvailabilityComponent);
    fixture.componentRef.setInput('free', free);
    fixture.componentRef.setInput('capacity', 3);
    fixture.componentRef.setInput('status', status);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent?.trim()).toBe(text);
    expect(element.getAttribute('data-status')).toBe(status);
  });
});
