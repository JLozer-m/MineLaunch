import React from 'react';
import { BarChart2 } from 'lucide-react';

export const YearChartCard: React.FC = () => {
  return (
    <div className="card card-year-chart">
      <div className="year-chart-header">
        <BarChart2 size={20} className="year-badge-icon" />
      </div>

      <div className="chart-visual-container">
        {/* Custom SVG line chart to match the design precisely */}
        <svg viewBox="0 0 120 90" width="100%" height="100%" style={{ overflow: 'visible' }}>
          {/* Grid lines */}
          <line x1="0" y1="15" x2="120" y2="15" stroke="#F1F1F1" strokeWidth="0.5" />
          <line x1="0" y1="35" x2="120" y2="35" stroke="#F1F1F1" strokeWidth="0.5" />
          <line x1="0" y1="55" x2="120" y2="55" stroke="#F1F1F1" strokeWidth="0.5" />
          <line x1="0" y1="75" x2="120" y2="75" stroke="#F1F1F1" strokeWidth="0.5" />

          {/* Yesterday Line (Gray Curve) */}
          <path
            d="M 5,65 Q 25,60 45,55 T 85,60 T 115,50"
            fill="none"
            stroke="#CFCFCF"
            strokeWidth="1.5"
          />

          {/* Today Line (Coral Curve with vertical highlighted line) */}
          <path
            d="M 5,75 Q 25,50 45,45 T 85,35 T 115,15"
            fill="none"
            stroke="#E0533C"
            strokeWidth="2.0"
          />

          {/* Highlight vertical marker line */}
          <line x1="90" y1="15" x2="90" y2="80" stroke="#E0533C" strokeWidth="1.0" strokeDasharray="2,2" />
          
          {/* Yesterday Badge */}
          <g transform="translate(10, 40)">
            <rect x="0" y="0" width="22" height="12" rx="4" fill="#111111" />
            <text x="11" y="8" fill="#FFFFFF" fontSize="6.5" fontWeight="600" textAnchor="middle">Yest.</text>
          </g>

          {/* Today Badge at the top of the vertical line */}
          <g transform="translate(78, 10)">
            <rect x="0" y="0" width="24" height="12" rx="4" fill="#E0533C" />
            <text x="12" y="8" fill="#FFFFFF" fontSize="6.5" fontWeight="600" textAnchor="middle">Today</text>
          </g>
        </svg>
      </div>
    </div>
  );
};
