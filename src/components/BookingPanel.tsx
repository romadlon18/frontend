import React, { useState, useEffect } from 'react';
import type { ParkingSpot, Booking } from '../types';
import { getRateBySpotType } from '../utils/storage';
import { audio } from '../utils/audio';
import { Info, User, CreditCard, Clock, CheckCircle2, ShieldAlert, Zap, Award, Calendar } from 'lucide-react';

interface BookingPanelProps {
  spot: ParkingSpot | null;
  onBook: (
    spotId: string,
    name: string,
    licensePlate: string,
    durationMinutes: number,
    vehicleSize: 'compact' | 'standard' | 'large'
  ) => void;
  onCheckout: (spotId: string) => void;
  currentTime: Date;
}

export const BookingPanel: React.FC<BookingPanelProps> = ({
  spot,
  onBook,
  onCheckout,
  currentTime,
}) => {
  // Booking form states
  const [name, setName] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [vehicleSize, setVehicleSize] = useState<'compact' | 'standard' | 'large'>('standard');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{ spotId: string; name: string } | null>(null);

  // Sync default vehicle size with spot size when spot changes
  useEffect(() => {
    if (spot && spot.status === 'available') {
      setVehicleSize(spot.size);
      setName('');
      setLicensePlate('');
      setDurationMinutes(60);
      setShowSuccess(false);
    }
  }, [spot]);

  if (!spot) {
    return (
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100%', minHeight: '380px', textAlign: 'center', gap: '1rem' }}>
        <div style={{
          padding: '1.25rem',
          borderRadius: '50%',
          background: 'rgba(139, 92, 246, 0.1)',
          color: 'var(--color-selected)',
          boxShadow: '0 0 20px rgba(139, 92, 246, 0.1) inset'
        }}>
          <Info size={48} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Detail Tempat Parkir</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '280px' }}>
            Pilih salah satu slot tempat parkir pada denah untuk melakukan pemesanan atau melihat rincian pemesanan aktif.
          </p>
        </div>
      </div>
    );
  }

  const ratePerHour = getRateBySpotType(spot.type);

  // Format Indonesian Rupiah
  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  };

  const handleQuickDuration = (minutes: number) => {
    audio.playClick();
    setDurationMinutes(prev => Math.max(15, prev + minutes));
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !licensePlate.trim()) {
      audio.playError();
      alert('Mohon isi nama pemesan dan nomor kendaraan.');
      return;
    }

    onBook(spot.id, name, licensePlate, durationMinutes, vehicleSize);
    
    // Play success chime and show confirmation message
    audio.playSuccess();
    setSuccessInfo({ spotId: spot.id, name });
    setShowSuccess(true);

    // Auto-clear confirmation state after 3.5 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setSuccessInfo(null);
    }, 3500);
  };

  // Active Booking Calculations
  const renderActiveBooking = (booking: Booking) => {
    const start = new Date(booking.startTime);
    const end = new Date(start.getTime() + booking.durationMinutes * 60 * 1000);
    const elapsedMs = currentTime.getTime() - start.getTime();
    const remainingMs = end.getTime() - currentTime.getTime();
    
    const isOvertime = remainingMs < 0;
    const absDiffMs = Math.abs(remainingMs);
    
    // Calculate display hours, minutes, seconds
    const hours = Math.floor(absDiffMs / (1000 * 60 * 60));
    const minutes = Math.floor((absDiffMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((absDiffMs % (1000 * 60)) / 1000);
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // Calculate current cost
    // Normal cost based on booked duration
    const bookedHours = Math.max(1, Math.ceil(booking.durationMinutes / 60));
    const baseCost = bookedHours * booking.costRate;

    // Overtime cost (1.5x rate penalty)
    let overtimeCost = 0;
    if (isOvertime) {
      const overtimeMinutes = Math.max(0, elapsedMs / 1000 / 60 - booking.durationMinutes);
      const overtimeHours = Math.ceil(overtimeMinutes / 60);
      overtimeCost = overtimeHours * (booking.costRate * 1.5);
    }
    const totalCost = baseCost + overtimeCost;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        {/* Spot Tag Header */}
        <div className="flex-between">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>SLOT {spot.id}</span>
            {spot.type === 'vip' && <span className="badge badge-vip"><Award size={12} style={{ marginRight: '3px' }} /> VIP</span>}
            {spot.type === 'ev' && <span className="badge badge-ev"><Zap size={12} style={{ marginRight: '3px' }} /> EV</span>}
            {spot.type === 'regular' && <span className="badge badge-regular">REGULER</span>}
          </div>
          <span className="badge badge-occupied">Terisi</span>
        </div>

        <div className="divider" style={{ margin: '0.25rem 0' }}></div>

        {/* Booking Details Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <User size={18} style={{ color: 'var(--text-secondary)' }} />
            <div style={{ flexGrow: 1 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>NAMA PEMESAN</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>{booking.name}</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <CreditCard size={18} style={{ color: 'var(--text-secondary)' }} />
            <div style={{ flexGrow: 1 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>NOMOR KENDARAAN</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{booking.licensePlate}</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Calendar size={18} style={{ color: 'var(--text-secondary)' }} />
            <div style={{ flexGrow: 1 }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>WAKTU MASUK & ESTIMASI</div>
              <div style={{ fontSize: '0.85rem', fontWeight: 500 }}>
                {start.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                <span style={{ color: 'var(--text-muted)' }}> s.d </span>
                {end.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} ({booking.durationMinutes} menit)
              </div>
            </div>
          </div>

        </div>

        <div className="divider" style={{ margin: '0.25rem 0' }}></div>

        {/* Live Timer Section */}
        <div 
          className="glass-panel" 
          style={{ 
            background: isOvertime ? 'rgba(239, 68, 68, 0.05)' : 'rgba(16, 185, 129, 0.05)',
            borderColor: isOvertime ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
            padding: '1rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.25rem',
            position: 'relative'
          }}
        >
          <div className="flex-center" style={{ gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: isOvertime ? 'var(--color-occupied)' : 'var(--color-available)' }}>
            {isOvertime ? <ShieldAlert size={14} className="pulse-red" /> : <Clock size={14} />}
            <span>{isOvertime ? 'WAKTU LEMBUR (OVERTIME)' : 'SISA WAKTU PARKIR'}</span>
          </div>
          <div 
            style={{ 
              fontSize: '2rem', 
              fontWeight: 800, 
              fontFamily: 'monospace', 
              color: isOvertime ? 'var(--color-occupied)' : 'var(--color-available)',
              textShadow: isOvertime ? '0 0 10px rgba(239, 68, 68, 0.2)' : '0 0 10px rgba(16, 185, 129, 0.2)'
            }}
          >
            {isOvertime ? `+${timeString}` : timeString}
          </div>
          {isOvertime && (
            <div style={{ fontSize: '0.7rem', color: 'var(--color-occupied)', fontWeight: 500 }}>
              Denda lembur 1.5x tarif normal berlaku!
            </div>
          )}
        </div>

        {/* Charges Panel */}
        <div className="glass-panel" style={{ background: 'rgba(8, 12, 21, 0.4)', padding: '1rem' }}>
          <div className="flex-between" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
            <span>Tarif Normal ({bookedHours} jam):</span>
            <span>{formatIDR(baseCost)}</span>
          </div>
          {isOvertime && (
            <div className="flex-between" style={{ fontSize: '0.8rem', color: 'var(--color-occupied)', marginBottom: '0.4rem' }}>
              <span>Biaya Lembur:</span>
              <span>{formatIDR(overtimeCost)}</span>
            </div>
          )}
          <div className="divider" style={{ margin: '0.5rem 0' }}></div>
          <div className="flex-between" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
            <span>Total Tagihan:</span>
            <span style={{ color: 'var(--color-ev)' }}>{formatIDR(totalCost)}</span>
          </div>
        </div>

        {/* Checkout Button */}
        <button
          className="btn-secondary"
          onClick={() => {
            audio.playCheckout();
            onCheckout(spot.id);
          }}
        >
          Selesai Parkir & Bayar
        </button>
      </div>
    );
  };

  return (
    <div className="glass-panel" style={{ height: '100%', minHeight: '450px' }}>
      {showSuccess && successInfo ? (
        /* Success Screen */
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          textAlign: 'center',
          gap: '1.25rem',
          padding: '2rem 1rem',
          animation: 'fadeIn 0.3s ease-out'
        }}>
          <div style={{
            color: 'var(--color-available)',
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '1.25rem',
            borderRadius: '50%',
            boxShadow: '0 0 20px rgba(16, 185, 129, 0.2)'
          }}>
            <CheckCircle2 size={56} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>Pemesanan Berhasil!</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Slot <strong style={{ color: '#ffffff' }}>{successInfo.spotId}</strong> telah berhasil dipesan atas nama <strong style={{ color: '#ffffff' }}>{successInfo.name}</strong>.
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem' }}>
              Pintu palang masuk otomatis terbuka. Silakan parkir kendaraan Anda.
            </p>
          </div>
        </div>
      ) : spot.status === 'occupied' && spot.currentBooking ? (
        /* Occupied Details Page */
        renderActiveBooking(spot.currentBooking)
      ) : (
        /* Available Booking Form */
        <form onSubmit={handleBookSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Form Header */}
          <div className="flex-between">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>SLOT {spot.id}</span>
              {spot.type === 'vip' && <span className="badge badge-vip"><Award size={12} style={{ marginRight: '3px' }} /> VIP</span>}
              {spot.type === 'ev' && <span className="badge badge-ev"><Zap size={12} style={{ marginRight: '3px' }} /> EV</span>}
              {spot.type === 'regular' && <span className="badge badge-regular">REGULER</span>}
            </div>
            <span className="badge badge-available">Tersedia</span>
          </div>

          <div className="divider" style={{ margin: '0.25rem 0' }}></div>

          {/* Name Field */}
          <div className="form-group">
            <label>Nama Pemesan</label>
            <input
              type="text"
              className="form-input"
              placeholder="Masukkan nama lengkap..."
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* License Plate Field */}
          <div className="form-group">
            <label>Nomor Kendaraan</label>
            <input
              type="text"
              className="form-input"
              style={{ textTransform: 'uppercase' }}
              placeholder="Contoh: B 1234 ABC..."
              required
              value={licensePlate}
              onChange={(e) => setLicensePlate(e.target.value)}
            />
          </div>

          {/* Vehicle Size Field */}
          <div className="form-group">
            <label>Ukuran Kendaraan</label>
            <div className="radio-group">
              {(['compact', 'standard', 'large'] as const).map(sizeOpt => {
                const labels = { compact: 'Kecil', standard: 'Sedang', large: 'Besar' };
                return (
                  <label key={sizeOpt} className="radio-btn">
                    <input
                      type="radio"
                      name="vehicleSize"
                      checked={vehicleSize === sizeOpt}
                      onChange={() => setVehicleSize(sizeOpt)}
                    />
                    <span>{labels[sizeOpt]}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Duration Selector */}
          <div className="form-group" style={{ marginBottom: '0.5rem' }}>
            <div className="flex-between">
              <label>Durasi Parkir</label>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-selected)' }}>
                {Math.floor(durationMinutes / 60)}j {durationMinutes % 60}m
              </span>
            </div>
            
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => handleQuickDuration(-15)}
                disabled={durationMinutes <= 15}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-glass)',
                  color: 'var(--text-primary)',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  opacity: durationMinutes <= 15 ? 0.3 : 1
                }}
              >
                -15m
              </button>
              <input
                type="range"
                min="15"
                max="480"
                step="15"
                style={{ flexGrow: 1, accentColor: 'var(--color-selected)', cursor: 'pointer' }}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(parseInt(e.target.value))}
              />
              <button
                type="button"
                onClick={() => handleQuickDuration(15)}
                disabled={durationMinutes >= 480}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-glass)',
                  color: 'var(--text-primary)',
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  opacity: durationMinutes >= 480 ? 0.3 : 1
                }}
              >
                +15m
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
            <button
              type="button"
              className="badge"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', cursor: 'pointer', color: 'var(--text-primary)' }}
              onClick={() => { audio.playClick(); setDurationMinutes(60); }}
            >
              1 Jam
            </button>
            <button
              type="button"
              className="badge"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', cursor: 'pointer', color: 'var(--text-primary)' }}
              onClick={() => { audio.playClick(); setDurationMinutes(120); }}
            >
              2 Jam
            </button>
            <button
              type="button"
              className="badge"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', cursor: 'pointer', color: 'var(--text-primary)' }}
              onClick={() => { audio.playClick(); setDurationMinutes(180); }}
            >
              3 Jam
            </button>
            {/* Quick test selection */}
            <button
              type="button"
              className="badge"
              style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.3)', cursor: 'pointer', color: 'var(--color-available)' }}
              onClick={() => { audio.playClick(); setDurationMinutes(1); }}
            >
              1 Mnt (Demo)
            </button>
          </div>

          {/* Fee Summary */}
          <div className="glass-panel" style={{ background: 'rgba(8, 12, 21, 0.4)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div className="flex-between" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <span>Tarif per Jam ({spot.type.toUpperCase()}):</span>
              <span style={{ fontWeight: 600 }}>{formatIDR(ratePerHour)}/jam</span>
            </div>
            <div className="flex-between" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <span>Durasi Sewa:</span>
              <span style={{ fontWeight: 600 }}>{Math.ceil(durationMinutes / 60)} Jam</span>
            </div>
            <div className="divider" style={{ margin: '0.5rem 0' }}></div>
            <div className="flex-between" style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              <span>Estimasi Total:</span>
              <span style={{ color: 'var(--color-available)' }}>{formatIDR(Math.ceil(durationMinutes / 60) * ratePerHour)}</span>
            </div>
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary">
            Konfirmasi & Pesan Slot
          </button>

        </form>
      )}
    </div>
  );
};
