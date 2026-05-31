import React, { useState } from 'react';
import { ChevronDown, Settings } from 'lucide-react';

interface ServerCardProps {
  name: string;
  ip: string;
  region: string;
  initialStatus: 'online' | 'offline';
}

export const VisaCard: React.FC<ServerCardProps> = ({
  name,
  ip,
  region,
  initialStatus
}) => {
  const [status, setStatus] = useState<'online' | 'offline' | 'starting' | 'stopping'>(initialStatus);

  const handleStart = () => {
    setStatus('starting');
    setTimeout(() => {
      setStatus('online');
      alert(`${name} is now online!`);
    }, 2000);
  };

  const handleStop = () => {
    setStatus('stopping');
    setTimeout(() => {
      setStatus('offline');
      alert(`${name} is now offline.`);
    }, 2000);
  };

  const getStatusColor = () => {
    if (status === 'online') return '#00FF66';
    if (status === 'offline') return '#FF3B30';
    return '#FF9500'; // Starting / Stopping
  };

  const getStatusText = () => {
    if (status === 'online') return 'ONLINE';
    if (status === 'offline') return 'OFFLINE';
    if (status === 'starting') return 'STARTING...';
    return 'STOPPING...';
  };

  return (
    <div className="card card-visa" style={{ gridColumn: 'span 8' }}>
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span 
            style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              backgroundColor: getStatusColor(),
              boxShadow: `0 0 8px ${getStatusColor()}`
            }} 
          />
          <span className="visa-brand" style={{ fontStyle: 'normal', color: 'var(--text-primary)', fontWeight: 'bold' }}>
            {name}
          </span>
        </div>
        <button className="dropdown-select" onClick={() => alert('Change server region...')}>
          <span>{region}</span>
          <ChevronDown size={14} />
        </button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <p className="visa-linked-desc">Server Address</p>
          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: getStatusColor() }}>
            {getStatusText()}
          </span>
        </div>
        <h2 className="visa-card-number" style={{ fontSize: '1.2rem', letterSpacing: '0.5px' }}>
          {ip}
        </h2>
      </div>

      <div className="visa-actions">
        <button 
          className="btn-visa-action receive" 
          onClick={handleStart}
          disabled={status === 'online' || status === 'starting' || status === 'stopping'}
          style={{ opacity: (status === 'online' || status === 'starting') ? 0.5 : 1 }}
        >
          Start Server
        </button>
        <button 
          className="btn-visa-action send" 
          onClick={handleStop}
          disabled={status === 'offline' || status === 'starting' || status === 'stopping'}
          style={{ opacity: (status === 'offline' || status === 'stopping') ? 0.5 : 1 }}
        >
          Stop Server
        </button>
      </div>

      <div className="visa-footer" style={{ justifyContent: 'flex-end', paddingTop: '15px' }}>
        <button className="btn-edit-limits" onClick={() => alert(`Opening settings for ${name}...`)}>
          <Settings size={12} />
          <span>Edit server settings</span>
        </button>
      </div>
    </div>
  );
};
