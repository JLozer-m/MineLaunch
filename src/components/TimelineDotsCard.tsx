import React from 'react';
import { Clock } from 'lucide-react';

export const TimelineDotsCard: React.FC = () => {
  // Dot matrix states representing server TPS ticks (10 x 3)
  const dotRows = [
    // Row 1 (8 stable 20.0 TPS, 2 light load drops)
    ['active', 'active', 'active', 'active', 'active', 'active', 'active', 'active', 'inactive', 'inactive'],
    // Row 2 (9 stable, 1 drop)
    ['active', 'active', 'active', 'active', 'active', 'active', 'active', 'active', 'active', 'inactive'],
    // Row 3 (5 stable, 5 drops during backup)
    ['active', 'active', 'active', 'active', 'active', 'inactive', 'inactive', 'inactive', 'inactive', 'inactive'],
  ];

  return (
    <div className="card card-dots-matrix">
      <div className="dots-icon-badge">
        <Clock size={20} />
      </div>
      
      <div>
        <h3 className="dots-title">TPS Status</h3>
        <p className="dots-subtitle">20.0 TPS (Stable)</p>
      </div>

      <div className="dots-grid">
        {dotRows.flat().map((state, idx) => (
          <span 
            key={idx} 
            className={`dot-indicator ${state}`}
          />
        ))}
      </div>
    </div>
  );
};
