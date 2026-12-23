import { toEquipmentStatus, toEquipmentType } from './equipment.model';

describe('toEquipmentStatus', () => {
  it('keeps a known status', () => {
    expect(toEquipmentStatus('LIMITED')).toBe('LIMITED');
  });

  it.each(['BROKEN', 'toString', '', null, undefined, 3])('maps %s to UNKNOWN', (value) => {
    expect(toEquipmentStatus(value)).toBe('UNKNOWN');
  });
});

describe('toEquipmentType', () => {
  it('keeps a known type and maps anything else to OTHER', () => {
    expect(toEquipmentType('CARDIO')).toBe('CARDIO');
    expect(toEquipmentType('FUNCTIONAL')).toBe('OTHER');
    expect(toEquipmentType(null)).toBe('OTHER');
  });
});
