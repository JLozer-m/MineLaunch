import React from 'react';
import { ChevronDown, ArrowUpRight, ArrowDownRight, Eye } from 'lucide-react';

export const StatsCard: React.FC = () => {
  return (
    <div className="card-stats-column">
      {/* Total Donations Card */}
      <div className="stat-item-card">
        <div className="stat-icon-badge">
          <ArrowUpRight size={16} />
        </div>
        <span className="stat-label">Store Donations</span>
        <span className="stat-value income">$ 23,194.80</span>
        
        <div className="stat-dropdown-pos">
          <button className="dropdown-select">
            <span>Weekly</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>

      {/* Host Expenses Card */}
      <div className="stat-item-card">
        <div className="stat-icon-badge">
          <ArrowDownRight size={16} />
        </div>
        <span className="stat-label">Host Expenses</span>
        <span className="stat-value">$ 8,145.20</span>
        
        <div className="stat-dropdown-pos">
          <button className="dropdown-select">
            <span>Weekly</span>
            <ChevronDown size={14} />
          </button>
        </div>

        <button className="stat-link-btn" onClick={() => alert('Viewing hosting invoices...')}>
          <Eye size={12} color="#E0533C" />
          <span>View invoices</span>
        </button>
      </div>
    </div>
  );
};
