import React from 'react';
import { Compass, Server, Settings } from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: any) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  setActiveView
}) => {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="logo-container">
          <span>N9</span>
        </div>
      </div>
      
      {/* Sidebar Capsule in the Middle */}
      <div className="sidebar-middle-capsule">
        <button 
          className={`sidebar-capsule-btn ${activeView === 'discover' ? 'active' : ''}`}
          onClick={() => setActiveView('discover')}
          title="Discover Servers"
        >
          <Compass size={20} />
        </button>

        <button 
          className={`sidebar-capsule-btn ${activeView === 'servers' ? 'active' : ''}`}
          onClick={() => setActiveView('servers')}
          title="My Servers"
        >
          <Server size={20} />
        </button>
      </div>

      <div 
        className="sidebar-bottom" 
        onClick={() => alert('Opening panel settings...')}
      >
        <Settings size={20} />
      </div>
    </aside>
  );
};
