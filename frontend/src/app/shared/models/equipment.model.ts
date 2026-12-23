export type EquipmentType = 'STRENGTH' | 'CARDIO' | 'FREE_WEIGHTS' | 'OTHER';

/** UNKNOWN stands for any value this version of the app does not know. */
export type EquipmentStatus = 'AVAILABLE' | 'LIMITED' | 'FULL' | 'OUT_OF_SERVICE' | 'UNKNOWN';

export interface Equipment {
  readonly id: string;
  readonly gymId: string;
  readonly name: string;
  readonly type: EquipmentType;
  readonly capacity: number;
  readonly occupiedCount: number;
  readonly availableCount: number;
  /** Decided by the server. The app never works it out from the counts. */
  readonly status: EquipmentStatus;
}

export const EQUIPMENT_TYPE_LABELS: Readonly<Record<EquipmentType, string>> = {
  STRENGTH: 'Strength',
  CARDIO: 'Cardio',
  FREE_WEIGHTS: 'Free weights',
  OTHER: 'Other',
};

export const EQUIPMENT_STATUS_LABELS: Readonly<Record<EquipmentStatus, string>> = {
  AVAILABLE: 'Available',
  LIMITED: 'Limited',
  FULL: 'Full',
  OUT_OF_SERVICE: 'Out of service',
  UNKNOWN: 'Status unknown',
};

export function toEquipmentType(value: unknown): EquipmentType {
  return typeof value === 'string' && Object.hasOwn(EQUIPMENT_TYPE_LABELS, value)
    ? (value as EquipmentType)
    : 'OTHER';
}

export function toEquipmentStatus(value: unknown): EquipmentStatus {
  return typeof value === 'string' && Object.hasOwn(EQUIPMENT_STATUS_LABELS, value)
    ? (value as EquipmentStatus)
    : 'UNKNOWN';
}
