import React from 'react';
import { Time, Theme } from '../types';
import { getThemeColors } from '../utils/themeUtils';

interface ClockProps {
  time: Time;
  size?: number;
  theme?: Theme;
}

const Clock: React.FC<ClockProps> = ({ time, size = 300, theme = 'pastel' }) => {
  const { hour, minute } = time;
  // Explicitly cast theme to Theme to resolve the string assignment error
  const colors = getThemeColors(theme as Theme);

  // Calculate angles
  // Minute hand moves 6 degrees per minute (360 / 60)
  const minuteAngle = minute * 6;
  
  // Hour hand moves 30 degrees per hour (360 / 12) PLUS 0.5 degrees per minute
  const hourAngle = ((hour % 12) * 30) + (minute * 0.5);

  const markerColor = colors.clockMarker;
  const numberColor = colors.clockNumber;
  const handColor = colors.clockHand;
  const faceColor = colors.clockFace;

  const renderMarkers = () => {
    const markers = [];
    for (let i = 0; i < 60; i++) {
      const isHour = i % 5 === 0;
      const angle = i * 6;
      
      // Frame is at radius 48 (y=2 at top).
      // We want a gap from the frame. Start at radius 45 (y=5).
      const startY = 5;
      
      // Markers: Smaller and thinner as requested
      const length = isHour ? 5 : 2; 
      const strokeWidth = isHour ? 1.5 : 0.75; 
      
      markers.push(
        <line
          key={i}
          x1="50"
          y1={startY}
          x2="50"
          y2={startY + length}
          transform={`rotate(${angle} 50 50)`}
          stroke={markerColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      );
    }
    return markers;
  };

  const renderNumbers = () => {
    const numbers = [];
    for (let i = 1; i <= 12; i++) {
      const angle = i * 30;
      // Convert polar to cartesian
      // Center is 50, 50. 
      // Markers start at y=5, len=5, end at y=10 (radius 40).
      // Place numbers further inside at radius 30 to ensure gap.
      const radius = 30;
      const radians = (angle - 90) * (Math.PI / 180);
      const x = 50 + radius * Math.cos(radians);
      const y = 50 + radius * Math.sin(radians);
      
      numbers.push(
        <text
          key={i}
          x={x}
          y={y}
          fill={numberColor}
          fontSize="8"
          fontWeight="600"
          textAnchor="middle"
          alignmentBaseline="middle"
          style={{ fontFamily: 'Fredoka, sans-serif' }}
        >
          {i}
        </text>
      );
    }
    return numbers;
  };

  return (
    <div className="relative flex justify-center items-center drop-shadow-xl" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Clock Face */}
        <circle cx="50" cy="50" r="48" fill={faceColor} stroke={markerColor} strokeWidth="2" />
        
        {/* Markers */}
        {renderMarkers()}

        {/* Numbers */}
        {renderNumbers()}

        {/* Hands Wrapper for clean layering */}
        <g>
          {/* Hour Hand */}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="28" 
            stroke={handColor}
            strokeWidth="4"
            strokeLinecap="round"
            transform={`rotate(${hourAngle} 50 50)`}
          />
          
          {/* Minute Hand */}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="18"
            stroke={handColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${minuteAngle} 50 50)`}
          />

          {/* Center Cap */}
          <circle cx="50" cy="50" r="3" fill={handColor} />
          <circle cx="50" cy="50" r="1.5" fill={faceColor} />
        </g>
      </svg>
    </div>
  );
};

export default Clock;
