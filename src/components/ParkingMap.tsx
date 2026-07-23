import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Rect, Text, Group, Line, Arrow } from 'react-konva';
import type { ParkingSpot, FilterCriteria } from '../types';
import { audio } from '../utils/audio';

interface ParkingMapProps {
  spots: ParkingSpot[];
  selectedSpotId: string | null;
  setSelectedSpotId: (id: string | null) => void;
  filterCriteria: FilterCriteria;
}

export const ParkingMap: React.FC<ParkingMapProps> = ({
  spots,
  selectedSpotId,
  setSelectedSpotId,
  filterCriteria,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageDimensions, setStageDimensions] = useState({ width: 800, height: 580, scale: 1 });
  const [pulseColor, setPulseColor] = useState('rgba(245, 158, 11, 0.4)');

  // Flashing animation for search matches
  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setPulseColor(count % 2 === 0 ? 'rgba(245, 158, 11, 0.9)' : 'rgba(245, 158, 11, 0.2)');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Make Konva stage responsive
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        // Base width is 800px, base height is 580px
        const scale = Math.min(1.2, containerWidth / 800);
        setStageDimensions({
          width: 800 * scale,
          height: 580 * scale,
          scale: scale,
        });
      }
    };

    window.addEventListener('resize', handleResize);
    // Initial size calculation
    setTimeout(handleResize, 100);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Check if a spot matches filters and search
  const isMatch = (spot: ParkingSpot) => {
    const matchesSearch = filterCriteria.search
      ? spot.id.toLowerCase().includes(filterCriteria.search.toLowerCase()) ||
        spot.label.toLowerCase().includes(filterCriteria.search.toLowerCase())
      : true;

    const matchesStatus = filterCriteria.status !== 'all' ? spot.status === filterCriteria.status : true;
    const matchesType = filterCriteria.type !== 'all' ? spot.type === filterCriteria.type : true;
    const matchesSize = filterCriteria.size !== 'all' ? spot.size === filterCriteria.size : true;

    return matchesSearch && matchesStatus && matchesType && matchesSize;
  };

  const handleSpotClick = (spot: ParkingSpot) => {
    audio.playClick();
    setSelectedSpotId(spot.id);
  };

  // Base canvas design dimension: 800 x 580
  return (
    <div className="map-section" style={{ width: '100%' }}>
      <div className="glass-panel flex-between" style={{ padding: '0.75rem 1.25rem' }}>
        <div className="legend-container" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', fontSize: '0.85rem' }}>
          <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>LEGENDA:</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(16, 185, 129, 0.2)', border: '1px solid var(--color-available)' }}></div>
            <span style={{ color: 'var(--text-secondary)' }}>Tersedia</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid var(--color-occupied)' }}></div>
            <span style={{ color: 'var(--text-secondary)' }}>Terisi</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(139, 92, 246, 0.25)', border: '2px solid var(--color-selected)' }}></div>
            <span style={{ color: 'var(--text-secondary)' }}>Terpilih</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(245, 158, 11, 0.2)', border: '1px dashed var(--color-warning)' }}></div>
            <span style={{ color: 'var(--text-secondary)' }}>Sorot Pencarian</span>
          </div>
        </div>
      </div>

      <div ref={containerRef} className="map-container" style={{ width: '100%' }}>
        <Stage
          width={stageDimensions.width}
          height={stageDimensions.height}
          scaleX={stageDimensions.scale}
          scaleY={stageDimensions.scale}
        >
          <Layer>
            {/* Background Grid Elements for high-tech look */}
            <Rect width={800} height={580} fill="#0b0f19" cornerRadius={12} />
            
            {/* Draw Roads / Driving Lanes */}
            {/* Top Lane */}
            <Rect x={40} y={185} width={720} height={50} fill="#141c2f" opacity={0.6} />
            <Line points={[40, 210, 760, 210]} stroke="#475569" strokeWidth={2} dash={[10, 10]} />
            
            {/* Bottom Lane */}
            <Rect x={40} y={355} width={720} height={50} fill="#141c2f" opacity={0.6} />
            <Line points={[40, 380, 760, 380]} stroke="#475569" strokeWidth={2} dash={[10, 10]} />

            {/* Vertical Connecting Lanes */}
            <Rect x={40} y={185} width={50} height={220} fill="#141c2f" opacity={0.6} />
            <Rect x={710} y={185} width={50} height={220} fill="#141c2f" opacity={0.6} />

            {/* Lane Flow Directions (Arrows) */}
            {/* Entrance arrow (Bottom left pointing up) */}
            <Arrow
              points={[65, 520, 65, 435]}
              pointerLength={10}
              pointerWidth={10}
              fill="rgba(6, 182, 212, 0.4)"
              stroke="rgba(6, 182, 212, 0.4)"
              strokeWidth={4}
            />
            <Text x={25} y={535} text="MASUK" fontSize={11} fontFamily="'Outfit', sans-serif" fill="#06b6d4" fontStyle="bold" />
            
            {/* Exit arrow (Bottom right pointing down) */}
            <Arrow
              points={[735, 435, 735, 520]}
              pointerLength={10}
              pointerWidth={10}
              fill="rgba(239, 68, 68, 0.4)"
              stroke="rgba(239, 68, 68, 0.4)"
              strokeWidth={4}
            />
            <Text x={715} y={535} text="KELUAR" fontSize={11} fontFamily="'Outfit', sans-serif" fill="#ef4444" fontStyle="bold" />

            {/* Render Parking Spots */}
            {spots.map((spot) => {
              const matched = isMatch(spot);
              const isSelected = selectedSpotId === spot.id;
              
              // Colors configuration based on state
              let strokeColor = 'rgba(255,255,255,0.15)';
              let fillColor = 'rgba(20, 28, 47, 0.4)';
              let strokeWidth = 1.5;
              let dashPattern: number[] | undefined = undefined;

              if (matched && filterCriteria.search) {
                // If it is highlighted by search
                strokeColor = pulseColor;
                strokeWidth = 2;
                dashPattern = [4, 4];
              }

              if (spot.status === 'available') {
                fillColor = 'rgba(16, 185, 129, 0.1)';
                strokeColor = isSelected ? 'var(--color-selected)' : 'rgba(16, 185, 129, 0.5)';
              } else {
                fillColor = 'rgba(239, 68, 68, 0.1)';
                strokeColor = isSelected ? 'var(--color-selected)' : 'rgba(239, 68, 68, 0.5)';
              }

              if (isSelected) {
                fillColor = 'rgba(139, 92, 246, 0.25)';
                strokeColor = 'var(--color-selected)';
                strokeWidth = 3;
                dashPattern = undefined;
              }

              // Category specific glows
              let typeGlowColor = '';
              if (spot.type === 'vip') typeGlowColor = 'rgba(236, 72, 153, 0.08)';
              else if (spot.type === 'ev') typeGlowColor = 'rgba(6, 182, 212, 0.08)';

              return (
                <Group
                  key={spot.id}
                  onClick={() => handleSpotClick(spot)}
                  onTap={() => handleSpotClick(spot)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Subtle ambient type glow background */}
                  {typeGlowColor && (
                    <Rect
                      x={spot.x - 4}
                      y={spot.y - 4}
                      width={spot.width + 8}
                      height={spot.height + 8}
                      fill={typeGlowColor}
                      cornerRadius={8}
                    />
                  )}

                  {/* The Parking Spot Rectangle */}
                  <Rect
                    x={spot.x}
                    y={spot.y}
                    width={spot.width}
                    height={spot.height}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    dash={dashPattern}
                    cornerRadius={6}
                    shadowColor={isSelected ? 'var(--color-selected)' : 'transparent'}
                    shadowBlur={10}
                    shadowOpacity={0.5}
                  />

                  {/* Spot Tipe Marker Lines (EV/VIP indicators on the spot floor) */}
                  {spot.type === 'vip' && (
                    <Line
                      points={[spot.x + 5, spot.y + 5, spot.x + spot.width - 5, spot.y + 5]}
                      stroke="var(--color-vip)"
                      strokeWidth={3}
                    />
                  )}
                  {spot.type === 'ev' && (
                    <Line
                      points={[spot.x + 5, spot.y + 5, spot.x + spot.width - 5, spot.y + 5]}
                      stroke="var(--color-ev)"
                      strokeWidth={3}
                    />
                  )}

                  {/* Spot Label Text */}
                  <Text
                    x={spot.x}
                    y={spot.y + 12}
                    width={spot.width}
                    text={spot.id}
                    fontSize={14}
                    fontFamily="'Outfit', sans-serif"
                    fill={isSelected ? '#ffffff' : spot.type === 'vip' ? 'var(--color-vip)' : spot.type === 'ev' ? 'var(--color-ev)' : 'var(--text-primary)'}
                    fontStyle="bold"
                    align="center"
                  />

                  {/* Spot Specifications Text (e.g. VIP/EV and size) */}
                  <Text
                    x={spot.x}
                    y={spot.y + 30}
                    width={spot.width}
                    text={`${spot.type.toUpperCase()}`}
                    fontSize={8}
                    fontFamily="'Outfit', sans-serif"
                    fill="var(--text-secondary)"
                    fontStyle="bold"
                    align="center"
                  />
                  <Text
                    x={spot.x}
                    y={spot.y + 40}
                    width={spot.width}
                    text={`${spot.size.toUpperCase()}`}
                    fontSize={7}
                    fontFamily="'Outfit', sans-serif"
                    fill="var(--text-muted)"
                    align="center"
                  />

                  {/* Stylized Car Icon or Available Icon Inside the spot */}
                  {spot.status === 'occupied' ? (
                    // Draw a sleek stylized top-down car model
                    <Group x={spot.x + spot.width / 2 - 18} y={spot.y + 55}>
                      {/* Car Body shadow */}
                      <Rect
                        x={0}
                        y={0}
                        width={36}
                        height={46}
                        fill="#080c14"
                        cornerRadius={6}
                      />
                      {/* Main Car Chassis */}
                      <Rect
                        x={2}
                        y={2}
                        width={32}
                        height={42}
                        fill={spot.type === 'vip' ? '#db2777' : spot.type === 'ev' ? '#0891b2' : '#475569'}
                        cornerRadius={5}
                      />
                      {/* Windshield */}
                      <Rect
                        x={5}
                        y={10}
                        width={26}
                        height={10}
                        fill="#1e293b"
                        cornerRadius={2}
                      />
                      {/* Roof/Cabin */}
                      <Rect
                        x={6}
                        y={18}
                        width={24}
                        height={18}
                        fill="#0f172a"
                        cornerRadius={2}
                      />
                      {/* Headlights (yellow) */}
                      <Rect x={5} y={1} width={6} height={3} fill="#eab308" cornerRadius={1} />
                      <Rect x={25} y={1} width={6} height={3} fill="#eab308" cornerRadius={1} />
                      
                      {/* Taillights (red) */}
                      <Rect x={5} y={43} width={6} height={2} fill="#ef4444" cornerRadius={1} />
                      <Rect x={25} y={43} width={6} height={2} fill="#ef4444" cornerRadius={1} />
                    </Group>
                  ) : (
                    // Available placeholder icon/text
                    <Text
                      x={spot.x}
                      y={spot.y + 68}
                      width={spot.width}
                      text="KOSONG"
                      fontSize={9}
                      fontFamily="'Outfit', sans-serif"
                      fill="var(--color-available)"
                      fontStyle="bold"
                      align="center"
                    />
                  )}
                  
                  {/* Visual Filter Opacity Fade if not matching search/filter */}
                  {!matched && (
                    <Rect
                      x={spot.x - 2}
                      y={spot.y - 2}
                      width={spot.width + 4}
                      height={spot.height + 4}
                      fill="rgba(8, 11, 17, 0.75)"
                      cornerRadius={6}
                    />
                  )}
                </Group>
              );
            })}
          </Layer>
        </Stage>
      </div>
    </div>
  );
};
