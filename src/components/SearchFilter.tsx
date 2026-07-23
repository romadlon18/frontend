import React from 'react';
import type { FilterCriteria } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';

interface SearchFilterProps {
  criteria: FilterCriteria;
  setCriteria: React.Dispatch<React.SetStateAction<FilterCriteria>>;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({ criteria, setCriteria }) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCriteria(prev => ({ ...prev, search: e.target.value }));
  };

  const handleStatusChange = (status: 'all' | 'available' | 'occupied') => {
    setCriteria(prev => ({ ...prev, status }));
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCriteria(prev => ({ ...prev, type: e.target.value as any }));
  };

  const handleSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCriteria(prev => ({ ...prev, size: e.target.value as any }));
  };

  const clearFilters = () => {
    setCriteria({
      search: '',
      status: 'all',
      type: 'all',
      size: 'all'
    });
  };

  return (
    <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
        <SlidersHorizontal size={16} style={{ color: 'var(--color-selected)' }} />
        <span>PENCARIAN & FILTER</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', alignItems: 'end' }}>
        
        {/* Search Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>CARI NOMOR/NAMA SLOT</label>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="Cari slot (Contoh: A1, B3...)"
              value={criteria.search}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        {/* Status Filter Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>STATUS SLOT</label>
          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {(['all', 'available', 'occupied'] as const).map(statusOpt => {
              const isActive = criteria.status === statusOpt;
              const labels = { all: 'Semua', available: 'Tersedia', occupied: 'Terisi' };
              const colors = {
                all: 'var(--color-selected)',
                available: 'var(--color-available)',
                occupied: 'var(--color-occupied)'
              };
              
              return (
                <button
                  key={statusOpt}
                  type="button"
                  onClick={() => handleStatusChange(statusOpt)}
                  style={{
                    flexGrow: 1,
                    padding: '0.65rem 0.5rem',
                    background: isActive ? `rgba(${statusOpt === 'all' ? '139, 92, 246' : statusOpt === 'available' ? '16, 185, 129' : '239, 68, 68'}, 0.15)` : 'rgba(8, 12, 21, 0.4)',
                    border: '1px solid',
                    borderColor: isActive ? colors[statusOpt] : 'var(--border-glass)',
                    borderRadius: '8px',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  {labels[statusOpt]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Type Filter */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>TIPE TEMPAT PARKIR</label>
          <select
            className="form-input"
            value={criteria.type}
            onChange={handleTypeChange}
            style={{ cursor: 'pointer', appearance: 'none' }}
          >
            <option value="all">Semua Tipe</option>
            <option value="regular">Reguler</option>
            <option value="vip">VIP (Terdekat & Luas)</option>
            <option value="ev">EV Charging (Mobil Listrik)</option>
          </select>
        </div>

        {/* Size Filter */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>UKURAN KENDARAAN</label>
          <select
            className="form-input"
            value={criteria.size}
            onChange={handleSizeChange}
            style={{ cursor: 'pointer' }}
          >
            <option value="all">Semua Ukuran</option>
            <option value="compact">Kecil (Compact)</option>
            <option value="standard">Sedang (Standard)</option>
            <option value="large">Besar (Large/SUV)</option>
          </select>
        </div>

      </div>

      {(criteria.search || criteria.status !== 'all' || criteria.type !== 'all' || criteria.size !== 'all') && (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={clearFilters}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.8rem',
              fontWeight: 500,
              cursor: 'pointer',
              textDecoration: 'underline',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
          >
            Bersihkan filter
          </button>
        </div>
      )}
    </div>
  );
};
