import React, { useState, useEffect } from 'react';
import { Car, Clock } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <header className="glass-panel flex-between navbar-container" style={{ padding: '1rem 2rem', borderRadius: '16px' }}>
      <div className="flex-center" style={{ gap: '0.75rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #10b981, #059669)',
          padding: '0.6rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(16, 185, 129, 0.4)'
        }}>
          <Car size={24} color="#ffffff" />
        </div>
        <div>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            letterSpacing: '0.05em',
            background: 'linear-gradient(90deg, #ffffff, #a7f3d0)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
            display: 'inline-block'
          }}>
            PARKIRIFY
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.1em', fontWeight: 600 }}>
            SYSTEM MANAGEMENT PORTAL
          </p>
        </div>
      </div>

      <div className="flex-center" style={{ gap: '1rem', background: 'rgba(8, 12, 21, 0.4)', padding: '0.5rem 1rem', borderRadius: '10px', border: '1px solid var(--border-glass)' }}>
        <Clock size={16} className="text-secondary" style={{ color: 'var(--color-ev)' }} />
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'monospace' }}>
            {formatTime(time)}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
            {formatDate(time)}
          </div>
        </div>
      </div>
    </header>
  );
};
