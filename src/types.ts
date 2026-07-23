export interface Booking {
  id: string;
  spotId: string;
  name: string;
  licensePlate: string;
  startTime: string; // ISO datetime string
  durationMinutes: number;
  vehicleSize: 'compact' | 'standard' | 'large';
  costRate: number; // hourly rate in IDR
}

export interface ParkingSpot {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'regular' | 'vip' | 'ev';
  size: 'compact' | 'standard' | 'large';
  status: 'available' | 'occupied';
  currentBooking?: Booking;
}

export interface FilterCriteria {
  search: string;
  status: 'all' | 'available' | 'occupied';
  type: 'all' | 'regular' | 'vip' | 'ev';
  size: 'all' | 'compact' | 'standard' | 'large';
}
