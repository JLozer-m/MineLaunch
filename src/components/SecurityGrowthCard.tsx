import React, { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';

export const SecurityGrowthCard: React.FC = () => {
  const [isLocked, setIsLocked] = useState(true);

  // Growth rate settings (representing RAM usage)
  const percentage = 36;
  const radius = 40;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="card-lock-growth-column">
      {/* System Lock Card -> Whitelist Toggle */}
      <div className="lock-card" onClick={() => setIsLocked(!isLocked)}>
        <div className="lock-card-icon">
          {isLocked ? (
            <Lock size={22} color="#111111" style={{ transition: 'transform 0.3s' }} />
          ) : (
            <Unlock size={22} color="#E0533C" style={{ transform: 'scale(1.1)', transition: 'transform 0.3s' }} />
          )}
        </div>
        <span className="lock-card-title">
          {isLocked ? 'Whitelist Active' : 'Public Entry'}
        </span>
      </div>

      {/* Growth Rate Card -> RAM Usage */}
      <div className="growth-rate-card">
        <div className="radial-progress-container">
          <svg
            height={radius * 2}
            width={radius * 2}
            className="concentric-rings-svg"
          >
            {/* Background track */}
            <circle
              stroke="#E2E2E2"
              fill="transparent"
              strokeWidth={strokeWidth}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            {/* Progress line */}
            <circle
              stroke="#E0533C"
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={circumference + ' ' + circumference}
              style={{ strokeDashoffset, strokeLinecap: 'round' }}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
          </svg>
          <div className="radial-label-inner">
            <span className="radial-percent">{percentage}%</span>
            <span className="radial-title">RAM Usage</span>
          </div>
        </div>
      </div>
    </div>
  );
};
