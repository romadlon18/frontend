import type { ParkingSpot } from '../types';

const STORAGE_KEY = 'parking_management_system_spots';

// Default parking spots configuration
const DEFAULT_SPOTS: ParkingSpot[] = [
  // ROW A: VIP & EV Spots (Top)
  { id: 'A1', label: 'A1 (VIP)', x: 100, y: 70, width: 70, height: 110, type: 'vip', size: 'large', status: 'available' },
  { id: 'A2', label: 'A2 (VIP)', x: 190, y: 70, width: 70, height: 110, type: 'vip', size: 'standard', status: 'available' },
  { id: 'A3', label: 'A3 (EV)', x: 280, y: 70, width: 70, height: 110, type: 'ev', size: 'standard', status: 'available' },
  { id: 'A4', label: 'A4 (EV)', x: 420, y: 70, width: 70, height: 110, type: 'ev', size: 'compact', status: 'available' },
  { id: 'A5', label: 'A5', x: 510, y: 70, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },
  { id: 'A6', label: 'A6', x: 600, y: 70, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },

  // ROW B: Regular Spots (Middle)
  { id: 'B1', label: 'B1', x: 100, y: 240, width: 70, height: 110, type: 'regular', size: 'large', status: 'available' },
  { id: 'B2', label: 'B2', x: 190, y: 240, width: 70, height: 110, type: 'regular', size: 'standard', status: 'available' },
  { id: 'B3', label: 'B3', x: 280, y: 240, width: 70, height: 110, type: 'regular', size: 'standard', status: 'available' },
  { id: 'B4', label: 'B4', x: 420, y: 240, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },
  { id: 'B5', label: 'B5', x: 510, y: 240, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },
  { id: 'B6', label: 'B6', x: 600, y: 240, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },

  // ROW C: Regular Spots (Bottom)
  { id: 'C1', label: 'C1', x: 100, y: 410, width: 70, height: 110, type: 'regular', size: 'large', status: 'available' },
  { id: 'C2', label: 'C2', x: 190, y: 410, width: 70, height: 110, type: 'regular', size: 'standard', status: 'available' },
  { id: 'C3', label: 'C3', x: 280, y: 410, width: 70, height: 110, type: 'regular', size: 'standard', status: 'available' },
  { id: 'C4', label: 'C4', x: 420, y: 410, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },
  { id: 'C5', label: 'C5', x: 510, y: 410, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },
  { id: 'C6', label: 'C6', x: 600, y: 410, width: 70, height: 110, type: 'regular', size: 'compact', status: 'available' },
];

export const loadSpots = (): ParkingSpot[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading spots from localStorage:', error);
  }
  return DEFAULT_SPOTS;
};

export const saveSpots = (spots: ParkingSpot[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(spots));
  } catch (error) {
    console.error('Error saving spots to localStorage:', error);
  }
};

export const getRateBySpotType = (type: 'regular' | 'vip' | 'ev'): number => {
  switch (type) {
    case 'vip':
      return 15000; // Rp 15,000 / jam
    case 'ev':
      return 12000; // Rp 12,000 / jam
    case 'regular':
    default:
      return 5000;  // Rp 5,000 / jam
  }
};
