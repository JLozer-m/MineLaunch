import React, { useState } from 'react';
import { 
  MoreVertical, Grid, SlidersHorizontal, Search, X, 
  ChevronRight, Sun, ArrowUpRight 
} from 'lucide-react';

interface ActivityManagerProps {
  onManagementClick: () => void;
}

export const ActivityManager: React.FC<ActivityManagerProps> = ({ onManagementClick }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tags, setTags] = useState([
    { id: 'info', label: 'Info', hasDot: true },
    { id: 'warn', label: 'Warn', hasX: true },
    { id: 'error', label: 'Error', hasX: true }
  ]);

  const removeTag = (id: string) => {
    setTags(tags.filter(tag => tag.id !== id));
  };

  // Bar chart values representing ping network latency values
  const barData = [
    { height: 40, active: false },
    { height: 60, active: false },
    { height: 80, active: true },
    { height: 50, active: false },
    { height: 75, active: true },
    { height: 95, active: true },
    { height: 45, active: false },
    { height: 70, active: false }
  ];

  return (
    <div 
      className="card card-activity-manager" 
      onClick={onManagementClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Activity Manager Header -> Console Logs */}
      <div className="activity-header">
        <span className="activity-title">Console Logs</span>
        <div className="activity-controls-right">
          <button 
            className="activity-action-btn-circle" 
            aria-label="Open Advanced Console" 
            onClick={(e) => {
              e.stopPropagation();
              onManagementClick();
            }}
            title="Open Advanced Management console"
            style={{ color: 'var(--color-coral)', borderColor: 'rgba(224, 83, 60, 0.1)', backgroundColor: 'var(--color-coral-light)' }}
          >
            <ArrowUpRight size={16} />
          </button>
          <button className="activity-action-btn-circle" aria-label="Options" onClick={(e) => { e.stopPropagation(); alert('Opening log actions...'); }}>
            <MoreVertical size={16} />
          </button>
          <button className="activity-action-btn-circle" aria-label="Layout" onClick={(e) => { e.stopPropagation(); alert('Toggling log view layout...'); }}>
            <Grid size={16} />
          </button>
          <button className="btn-filter-toggle" onClick={(e) => { e.stopPropagation(); alert('Opening advanced filters...'); }}>
            <SlidersHorizontal size={14} />
            <span>Filters</span>
          </button>
        </div>
      </div>

      {/* Sub Header (Search and Tags) */}
      <div className="activity-sub-header-bar">
        <div className="activity-search-box">
          <Search size={14} className="activity-search-icon" />
          <input 
            type="text" 
            placeholder="Search console logs..." 
            className="activity-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="activity-filter-tags">
          {tags.map((tag) => (
            <div 
              key={tag.id} 
              className={`filter-tag ${tag.hasDot ? 'team-tag' : 'active-tag'}`}
            >
              {tag.hasDot && <span className="tag-dot"></span>}
              <span>{tag.label}</span>
              {tag.hasX && (
                <button 
                  onClick={() => removeTag(tag.id)} 
                  className="tag-close-btn"
                  aria-label={`Remove ${tag.label}`}
                >
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3-Column Layout */}
      <div className="activity-columns-container">
        {/* Column 1: Latency Value & Chart */}
        <div className="activity-col-left">
          <div className="activity-value-header">
            <span className="activity-value" style={{ fontSize: '1.9rem' }}>
              43.20 <span className="activity-currency" style={{ fontSize: '0.8rem', marginLeft: '5px' }}>MS PING</span>
            </span>
          </div>

          <div className="activity-bar-chart-visual">
            {barData.map((bar, index) => (
              <div key={index} className="bar-column-wrapper">
                <div 
                  className={`activity-bar ${!bar.active ? 'inactive' : ''}`}
                  style={{ height: `${bar.height}px` }}
                />
              </div>
            ))}
          </div>

          <div className="activity-chart-pagination">
            <span className="pag-dot"></span>
            <span className="pag-dot active"></span>
            <span className="pag-dot"></span>
            <span className="pag-dot"></span>
          </div>
        </div>

        {/* Column 2: Boot Tasks steps list */}
        <div className="activity-col-middle">
          <div className="business-plans-header">
            <span className="business-plans-title">Server boot tasks</span>
            <button className="tag-close-btn" aria-label="Task options">
              <MoreVertical size={14} />
            </button>
          </div>

          <div className="steps-list">
            <div className="steps-line"></div>
            
            <div className="step-item">
              <span className="step-node completed"></span>
              <div className="step-details">
                <span className="step-title">Load configurations</span>
              </div>
              <button className="btn-step-select" aria-label="Details" onClick={() => alert('Configuration files loaded successfully.')}>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="step-item">
              <span className="step-node completed"></span>
              <div className="step-details">
                <span className="step-title">Start SQLite Database</span>
              </div>
              <button className="btn-step-select" aria-label="Details" onClick={() => alert('Database online.')}>
                <ChevronRight size={14} />
              </button>
            </div>

            <div className="step-item">
              <span className="step-node"></span>
              <div className="step-details">
                <span className="step-title">Bind server port 25565</span>
              </div>
              <button className="btn-step-select" aria-label="Details" onClick={() => alert('Binding network socket listener...')}>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Column 3: Security & backups CTA */}
        <div className="activity-col-right">
          <div className="wallet-verif-box">
            <div className="wallet-verif-icon">
              <Sun size={20} />
            </div>
            <span className="wallet-verif-title">DDoS Protection</span>
            <p className="wallet-verif-desc">
              Enable premium traffic filtering and cloud backups.
            </p>
            <button className="btn-wallet-enable" onClick={() => alert('DDoS Shield enabled successfully!')}>Enable</button>
          </div>
        </div>
      </div>
    </div>
  );
};
