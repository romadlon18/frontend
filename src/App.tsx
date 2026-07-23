import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StatsBar } from './components/StatsBar';
import { SearchFilter } from './components/SearchFilter';
import { ParkingMap } from './components/ParkingMap';
import { BookingPanel } from './components/BookingPanel';
import type { ParkingSpot, Booking, FilterCriteria } from './types';
import { loadSpots, saveSpots, getRateBySpotType } from './utils/storage';

export const App: React.FC = () => {
  const [spots, setSpots] = useState<ParkingSpot[]>([]);
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const [filterCriteria, setFilterCriteria] = useState<FilterCriteria>({
    search: '',
    status: 'all',
    type: 'all',
    size: 'all',
  });
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Load spots from localStorage on mount
  useEffect(() => {
    const loadedSpots = loadSpots();
    setSpots(loadedSpots);
  }, []);

  // Update current time every second to drive active booking counters
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Handle new booking
  const handleBookSpot = (
    spotId: string,
    name: string,
    licensePlate: string,
    durationMinutes: number,
    vehicleSize: 'compact' | 'standard' | 'large'
  ) => {
    const updatedSpots = spots.map((spot) => {
      if (spot.id === spotId) {
        const costRate = getRateBySpotType(spot.type);
        const newBooking: Booking = {
          id: `book_${Date.now()}_${spotId}`,
          spotId,
          name,
          licensePlate: licensePlate.toUpperCase(),
          startTime: new Date().toISOString(),
          durationMinutes,
          vehicleSize,
          costRate,
        };
        return {
          ...spot,
          status: 'occupied' as const,
          currentBooking: newBooking,
        };
      }
      return spot;
    });

    setSpots(updatedSpots);
    saveSpots(updatedSpots);
  };

  // Handle checkout / end session
  const handleCheckoutSpot = (spotId: string) => {
    const updatedSpots = spots.map((spot) => {
      if (spot.id === spotId) {
        return {
          ...spot,
          status: 'available' as const,
          currentBooking: undefined,
        };
      }
      return spot;
    });

    setSpots(updatedSpots);
    saveSpots(updatedSpots);
  };

  // Find currently selected spot details
  const selectedSpot = spots.find((s) => s.id === selectedSpotId) || null;

  return (
    <div className="app-container">
      {/* Navigation Header */}
      <Navbar />

      {/* Dashboard Statistics Summary */}
      <StatsBar spots={spots} />

      {/* Main Grid: Left layout maps, Right booking controls */}
      <div className="dashboard-grid">
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Search & Filters */}
          <SearchFilter criteria={filterCriteria} setCriteria={setFilterCriteria} />

          {/* Interactive Layout Map */}
          <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="flex-between">
              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                DENAH PARKIR INTERAKTIF
              </h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Klik pada slot untuk melakukan tindakan
              </div>
            </div>
            <ParkingMap
              spots={spots}
              selectedSpotId={selectedSpotId}
              setSelectedSpotId={setSelectedSpotId}
              filterCriteria={filterCriteria}
            />
          </div>
        </div>

        {/* Right Column: Dynamic Form/Sesi Detail Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <BookingPanel
            spot={selectedSpot}
            onBook={handleBookSpot}
            onCheckout={handleCheckoutSpot}
            currentTime={currentTime}
          />
        </div>

      </div>

      {/* Footer System Branding */}
      <footer style={{ textAlign: 'center', padding: '1.5rem 0 0.5rem 0', borderTop: '1px solid var(--border-glass)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
        <div>
          &copy; {new Date().getFullYear()} <strong>PARKIRIFY</strong> &bull; Sistem Pengelolaan Parkiran Mobil Terpadu.
        </div>
        <div style={{ marginTop: '0.25rem', fontSize: '0.75rem' }}>
          Dibuat menggunakan React, TypeScript, Konva.js, dan Vanilla CSS.
        </div>
      </footer>
    </div>
  );
};

export default App;
