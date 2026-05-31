import React from 'react';
import { ChevronDown } from 'lucide-react';

export const AnnualProfitsCard: React.FC = () => {
  return (
    <div className="card card-annual-profits">
      <div className="card-header">
        <span className="card-title">RAM Allocation</span>
        <button className="dropdown-select">
          <span>Server-01</span>
          <ChevronDown size={14} />
        </button>
      </div>

      <div className="annual-profits-chart-container">
        <svg viewBox="0 0 150 140" width="100%" height="100%" style={{ overflow: 'visible' }}>
          {/* Outermost circle (Total Allocated 14 GB) */}
          <circle cx="75" cy="75" r="60" fill="#FCEEEB" />
          
          {/* Second circle (Used 9.3 GB) */}
          <circle cx="75" cy="85" r="48" fill="#FAD1C7" />
          
          {/* Third circle (Cache 6.8 GB) */}
          <circle cx="75" cy="95" r="36" fill="#F4A293" />
          
          {/* Innermost circle (Free 4 GB) */}
          <circle cx="75" cy="105" r="24" fill="#E0533C" />

          {/* Labels */}
          {/* 14 GB Label */}
          <text x="75" y="27" fill="#E0533C" fontSize="9" fontWeight="700" textAnchor="middle">
            14 GB
          </text>
          
          {/* 9.3 GB Label */}
          <text x="75" y="49" fill="#E0533C" fontSize="9" fontWeight="700" textAnchor="middle">
            9.3 GB
          </text>
          
          {/* 6.8 GB Label */}
          <text x="75" y="71" fill="#E0533C" fontSize="9" fontWeight="700" textAnchor="middle">
            6.8 GB
          </text>
          
          {/* 4 GB Label */}
          <text x="75" y="94" fill="#FFFFFF" fontSize="9" fontWeight="700" textAnchor="middle">
            4 GB
          </text>
        </svg>
      </div>
    </div>
  );
};
