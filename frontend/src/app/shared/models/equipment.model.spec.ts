import { toEquipmentStatus } from './equipment.model';

describe('toEquipmentStatus', () => {
  it('keeps a known status', () => {
    expect(toEquipmentStatus('LIMITED')).toBe('LIMITED');
  });

  it.each(['BROKEN', 'toString', '', null, undefined, 3])('maps %s to UNKNOWN', (value) => {
    expect(toEquipmentStatus(value)).toBe('UNKNOWN');
  });
});
